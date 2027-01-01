#!/usr/bin/env bash
# Deploy the backend to cPanel over SSH (host alias `waggom-cpanel` in ~/.ssh/config).
# Usage: ./deploy.sh   — run from the repo root on the branch you want live.
set -euo pipefail
HOST=waggom-cpanel
ROOT=/home/waggrtvc/server

echo "==> Uploading source"
rsync -az --delete \
  --exclude node_modules --exclude dist --exclude uploads --exclude tmp \
  --exclude .env --exclude '.git' --exclude stderr.log \
  ./ "$HOST:$ROOT/"

echo "==> Backup, install, migrate, build, restart"
ssh "$HOST" bash -s <<'REMOTE'
set -euo pipefail
set +u; source /home/waggrtvc/nodevenv/server/22/bin/activate; set -u
. ~/load_env.sh          # app env vars saved in cPanel (never printed)
cd ~/server
mkdir -p ~/backups
readarray -t P < <(python3 -c 'import os,urllib.parse as u;x=u.urlparse(os.environ["DATABASE_URL"]);print(u.unquote(x.username));print(u.unquote(x.password));print(x.path.lstrip("/"))')
MYSQL_PWD="${P[1]}" mariadb-dump -u "${P[0]}" --single-transaction --no-tablespaces "${P[2]}" > ~/backups/${P[2]}-$(date +%Y%m%d-%H%M).sql
ls -1t ~/backups/*.sql | tail -n +8 | xargs -r rm -f   # keep the 7 newest backups
npm install --no-audit --no-fund
npx prisma migrate deploy
npx prisma generate
npx tsc
touch tmp/restart.txt
echo "==> Restarted"
REMOTE

echo "==> Checking"
for i in 1 2 3 4 5; do
  code=$(curl -s -o /dev/null -w '%{http_code}' --max-time 60 https://api.waggom.org/api/cms/layout || true)
  [ "$code" = 200 ] && { echo "Live: API healthy (200)"; exit 0; }
  sleep 6
done
echo "API did not return 200 — check ~/server/stderr.log" >&2; exit 1
