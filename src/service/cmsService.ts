import type { Prisma } from '@prisma/client';
import { prisma } from '../config/prisma.js';
import { NotFoundError, BadRequestError } from '../utils/AppError.js';
import {
  SECTION_DEFS,
  getSectionDef,
  isCmsPage,
  isCmsSite,
  siteOf,
  validateContent,
  type CmsSite,
} from '../cms/sectionSchemas.js';
import { SECTION_DEFAULTS } from '../cms/sectionDefaults.js';

/** Reads and validates a `site` request value. Missing means the church site. */
export function parseSite(value: unknown): CmsSite {
  if (value === undefined || value === '') return 'church';
  if (!isCmsSite(value)) throw new BadRequestError('site must be "church" or "school"');
  return value;
}

/** Layout keys look like `layout.header` (church) or `school.layout.header`. */
const layoutName = (key: string) => key.replace(/^school\./, '').replace('layout.', '');

type PublicSection = { key: string; order: number; anchor: string | null; content: unknown };

/**
 * Fields that were added to a section after its row was first saved are filled
 * in from the defaults, so new options show up (and can be edited) on sections
 * that already exist. Fields the admin has saved, even empty ones, are kept.
 */
function withDefaults<T extends { key: string; content: Prisma.JsonValue }>(row: T): T {
  const defaults = SECTION_DEFAULTS[row.key];
  if (!defaults || typeof row.content !== 'object' || row.content === null || Array.isArray(row.content)) return row;
  const saved = row.content as Record<string, unknown>;
  const merged: Record<string, unknown> = { ...saved };
  for (const [name, value] of Object.entries(defaults)) {
    if (merged[name] === undefined) merged[name] = value;
  }
  return { ...row, content: merged as Prisma.JsonObject };
}

function toPublic(s: { key: string; order: number; content: Prisma.JsonValue }): PublicSection {
  const row = withDefaults(s);
  return { key: row.key, order: row.order, anchor: getSectionDef(row.key)?.anchor ?? null, content: row.content };
}

/**
 * Creates any section that is missing in the database, using its default
 * content. Existing sections (and the admin's edits) are never touched.
 * Returns the number of sections created.
 */
export async function ensureSections(): Promise<number> {
  const existing = await prisma.siteSection.findMany({ select: { key: true } });
  const have = new Set(existing.map((s) => s.key));
  const pageCounts = new Map<string, number>();
  let created = 0;

  for (const def of SECTION_DEFS) {
    const site = siteOf(def);
    const counterKey = `${site}:${def.page}`;
    const order = pageCounts.get(counterKey) ?? 0;
    pageCounts.set(counterKey, order + 1);
    if (have.has(def.key)) continue;

    await prisma.siteSection.create({
      data: {
        site,
        page: def.page,
        key: def.key,
        label: def.label,
        order,
        content: validateContent(def.key, SECTION_DEFAULTS[def.key] ?? {}) as Prisma.InputJsonObject,
      },
    });
    created++;
  }
  return created;
}

// ---------- Public ----------

/** Enabled sections of one page, in display order. */
export async function getPublicPage(page: string, site: CmsSite = 'church') {
  if (!isCmsPage(page, site)) throw new NotFoundError(`Unknown page: ${page}`);
  const sections = await prisma.siteSection.findMany({
    where: { site, page, enabled: true },
    orderBy: { order: 'asc' },
  });
  return { page, sections: sections.map(toPublic) };
}

/**
 * Header, footer and SEO, plus the on/off state of every anchored section so
 * the navigation can hide links to sections that are turned off.
 */
export async function getPublicLayout(site: CmsSite = 'church') {
  const sections = await prisma.siteSection.findMany({
    where: { site },
    select: { key: true, page: true, enabled: true, order: true, content: true },
  });

  const layout: Record<string, unknown> = {};
  const nav: { key: string; page: string; anchor: string; enabled: boolean }[] = [];
  const pages: Record<string, boolean> = {};

  for (const s of sections) {
    if (s.page === 'layout') {
      if (s.enabled) layout[layoutName(s.key)] = withDefaults(s).content;
      continue;
    }
    pages[s.page] = (pages[s.page] ?? false) || s.enabled;
    const anchor = getSectionDef(s.key)?.anchor;
    if (anchor) nav.push({ key: s.key, page: s.page, anchor, enabled: s.enabled });
  }
  return { ...layout, nav, pages };
}

// ---------- Admin ----------

export function getSchemas(site: CmsSite = 'church') {
  return SECTION_DEFS.filter((d) => siteOf(d) === site);
}

export async function listSections(page?: string, site: CmsSite = 'church') {
  if (page !== undefined && !isCmsPage(page, site)) throw new BadRequestError(`Unknown page: ${page}`);
  const rows = await prisma.siteSection.findMany({
    where: { site, ...(page ? { page } : {}) },
    orderBy: [{ page: 'asc' }, { order: 'asc' }],
  });
  return rows.map(withDefaults);
}

export async function getSection(key: string) {
  const section = await prisma.siteSection.findUnique({ where: { key } });
  if (!section) throw new NotFoundError('Section not found');
  return withDefaults(section);
}

export async function updateSection(key: string, input: { content?: unknown; enabled?: unknown }) {
  await getSection(key);
  const data: Prisma.SiteSectionUpdateInput = {};

  if (input.content !== undefined) {
    data.content = validateContent(key, input.content) as Prisma.InputJsonObject;
  }
  if (input.enabled !== undefined) {
    if (typeof input.enabled !== 'boolean') throw new BadRequestError('enabled must be true or false');
    if (getSectionDef(key)?.fixed && input.enabled === false) {
      throw new BadRequestError('This section cannot be turned off');
    }
    data.enabled = input.enabled;
  }
  if (Object.keys(data).length === 0) throw new BadRequestError('Nothing to update');

  return prisma.siteSection.update({ where: { key }, data });
}

export async function resetSection(key: string) {
  await getSection(key);
  const defaults = SECTION_DEFAULTS[key] ?? {};
  return prisma.siteSection.update({
    where: { key },
    data: { content: validateContent(key, defaults) as Prisma.InputJsonObject },
  });
}

/** Sets the order of a page's sections. `keys` must list every section of that page exactly once. */
export async function reorderSections(page: unknown, keys: unknown, site: CmsSite = 'church') {
  if (typeof page !== 'string' || !isCmsPage(page, site) || page === 'layout') {
    throw new BadRequestError('A valid page is required');
  }
  if (!Array.isArray(keys) || !keys.every((k) => typeof k === 'string')) {
    throw new BadRequestError('keys must be a list of section keys');
  }
  const current = await prisma.siteSection.findMany({ where: { site, page }, select: { key: true } });
  const currentKeys = new Set(current.map((s) => s.key));
  if (keys.length !== currentKeys.size || new Set(keys).size !== keys.length || !keys.every((k) => currentKeys.has(k))) {
    throw new BadRequestError('keys must list every section of the page exactly once');
  }

  await prisma.$transaction(
    (keys as string[]).map((key, order) => prisma.siteSection.update({ where: { key }, data: { order } })),
  );
  return listSections(page, site);
}
