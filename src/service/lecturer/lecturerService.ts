import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { prisma } from '../../config/prisma.js';
import { BadRequestError, NotFoundError, UnauthorizedError } from '../../utils/AppError.js';

const JWT_SECRET = process.env.JWT_SECRET ?? 'dev_secret';

// A real-looking hash, so a wrong email takes as long to reject as a wrong password.
const DUMMY_HASH = bcrypt.hashSync('not-a-real-password', 10);

export const MATERIAL_KINDS = ['link', 'document', 'slides', 'video', 'reading'];

const text = (v: unknown, field: string, required = true, max = 5000): string | null => {
  if (v === undefined || v === null || v === '') {
    if (required) throw new BadRequestError(`${field} is required`);
    return null;
  }
  if (typeof v !== 'string') throw new BadRequestError(`${field} must be text`);
  const t = v.trim();
  if (t.length > max) throw new BadRequestError(`${field} is too long`);
  return t;
};

/** Only web links are accepted, so a material can never be a script or file address. */
function webUrl(v: unknown): string {
  const raw = text(v, 'Link', true, 1000) as string;
  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    throw new BadRequestError('Link must be a full web address, like https://...');
  }
  if (url.protocol !== 'https:' && url.protocol !== 'http:') throw new BadRequestError('Link must start with http:// or https://');
  return url.toString();
}

// ---------- account ----------

export async function login(dto: Record<string, unknown>) {
  const email = String(dto.email ?? '').trim().toLowerCase();
  const password = String(dto.password ?? '');
  if (!email || !password) throw new BadRequestError('Email and password are required');

  const lecturer = await prisma.lecturer.findUnique({ where: { email } });
  const ok = await bcrypt.compare(password, lecturer?.passwordHash ?? DUMMY_HASH);
  if (!lecturer || !ok) throw new UnauthorizedError('Wrong email or password');
  if (!lecturer.active) throw new UnauthorizedError('This account is switched off. Please contact the administrator.');

  const accessToken = jwt.sign({ sub: lecturer.id, email: lecturer.email, role: 'lecturer' }, JWT_SECRET, { expiresIn: '1d' });
  return { accessToken, tokenType: 'Bearer', expiresIn: '1d', lecturer: { id: lecturer.id, name: lecturer.name, title: lecturer.title, email: lecturer.email } };
}

export async function getMe(id: string) {
  const me = await prisma.lecturer.findUnique({ where: { id }, select: { id: true, name: true, title: true, email: true, phone: true } });
  if (!me) throw new NotFoundError('Lecturer not found');
  return me;
}

export async function changePassword(id: string, dto: Record<string, unknown>) {
  const current = String(dto.currentPassword ?? '');
  const next = String(dto.newPassword ?? '');
  if (next.length < 8) throw new BadRequestError('New password must be at least 8 characters');
  const lecturer = await prisma.lecturer.findUnique({ where: { id } });
  if (!lecturer || !(await bcrypt.compare(current, lecturer.passwordHash))) throw new UnauthorizedError('Your current password is wrong');
  await prisma.lecturer.update({ where: { id }, data: { passwordHash: await bcrypt.hash(next, 10) } });
  return { success: true };
}

// ---------- the lecturer's courses ----------

const summaryInclude = {
  course: { select: { id: true, code: true, title: true, creditUnits: true } },
  semester: { select: { id: true, name: true, current: true, session: { select: { id: true, name: true } } } },
  _count: { select: { materials: true, weeks: true } },
} as const;

export async function listMyOfferings(lecturerId: string) {
  const offerings = await prisma.courseOffering.findMany({
    where: { lecturerId },
    include: summaryInclude,
    orderBy: [{ semester: { current: 'desc' } }, { semester: { session: { name: 'desc' } } }, { course: { code: 'asc' } }],
  });
  return offerings;
}

/** Loads an offering only if it belongs to this lecturer. */
async function ownOffering(lecturerId: string, id: string) {
  const offering = await prisma.courseOffering.findFirst({ where: { id, lecturerId }, select: { id: true } });
  if (!offering) throw new NotFoundError('Course not found');
}

export async function getMyOffering(lecturerId: string, id: string) {
  const offering = await prisma.courseOffering.findFirst({
    where: { id, lecturerId },
    include: {
      course: { include: { prerequisites: { select: { code: true, title: true } } } },
      semester: { select: { id: true, name: true, current: true, session: { select: { name: true } } } },
      weeks: { orderBy: { number: 'asc' } },
      materials: { orderBy: [{ weekNumber: 'asc' }, { createdAt: 'asc' }] },
    },
  });
  if (!offering) throw new NotFoundError('Course not found');
  return offering;
}

/** Saves the overview and replaces the weekly topics (numbered in the order given). */
export async function saveOutline(lecturerId: string, id: string, dto: Record<string, unknown>) {
  await ownOffering(lecturerId, id);
  const weeksRaw = dto.weeks === undefined ? [] : dto.weeks;
  if (!Array.isArray(weeksRaw) || weeksRaw.length > 60) throw new BadRequestError('An outline can have up to 60 weeks');
  const weeks = weeksRaw.map((w: Record<string, unknown>, i: number) => ({
    number: i + 1,
    topic: text(w?.topic, `Week ${i + 1} topic`, true, 255) as string,
    details: text(w?.details, `Week ${i + 1} details`, false),
  }));
  const maxWeek = weeks.length;

  await prisma.$transaction([
    prisma.courseOffering.update({ where: { id }, data: { overview: text(dto.overview, 'Overview', false, 20000) } }),
    prisma.offeringWeek.deleteMany({ where: { offeringId: id } }),
    prisma.offeringWeek.createMany({ data: weeks.map((w) => ({ ...w, offeringId: id })) }),
    // Materials tied to a week that no longer exists become course-wide.
    prisma.material.updateMany({ where: { offeringId: id, weekNumber: { gt: maxWeek } }, data: { weekNumber: null } }),
  ]);
  return getMyOffering(lecturerId, id);
}

// ---------- materials ----------

function materialData(dto: Record<string, unknown>) {
  const kind = typeof dto.kind === 'string' && MATERIAL_KINDS.includes(dto.kind) ? dto.kind : 'link';
  const weekNumber = dto.weekNumber === undefined || dto.weekNumber === null || dto.weekNumber === '' ? null : Number(dto.weekNumber);
  if (weekNumber !== null && (!Number.isInteger(weekNumber) || weekNumber < 1 || weekNumber > 60)) throw new BadRequestError('Week must be a number from 1 to 60');
  return { title: text(dto.title, 'Title', true, 255) as string, url: webUrl(dto.url), kind, weekNumber };
}

export async function addMaterial(lecturerId: string, offeringId: string, dto: Record<string, unknown>) {
  await ownOffering(lecturerId, offeringId);
  return prisma.material.create({ data: { offeringId, ...materialData(dto) } });
}

async function ownMaterial(lecturerId: string, id: string) {
  const material = await prisma.material.findFirst({ where: { id, offering: { lecturerId } }, select: { id: true } });
  if (!material) throw new NotFoundError('Material not found');
}

export async function updateMaterial(lecturerId: string, id: string, dto: Record<string, unknown>) {
  await ownMaterial(lecturerId, id);
  return prisma.material.update({ where: { id }, data: materialData(dto) });
}

export async function deleteMaterial(lecturerId: string, id: string) {
  await ownMaterial(lecturerId, id);
  await prisma.material.delete({ where: { id } });
  return { success: true };
}

/** Students registered for one of the lecturer's courses. */
export async function classList(lecturerId: string, offeringId: string) {
  await ownOffering(lecturerId, offeringId);
  const regs = await prisma.courseRegistration.findMany({
    where: { offeringId },
    include: { student: { select: { id: true, matricNo: true, admission: { select: { firstname: true, surname: true, otherNames: true } } } } },
    orderBy: { student: { matricNo: 'asc' } },
  });
  return regs.map((r) => ({ studentId: r.student.id, matricNo: r.student.matricNo, ...r.student.admission }));
}

/** Runs `work` only if the offering belongs to this lecturer. */
export async function ownThen<T>(lecturerId: string, offeringId: string, work: () => Promise<T>): Promise<T> {
  await ownOffering(lecturerId, offeringId);
  return work();
}
