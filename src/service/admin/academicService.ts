import bcrypt from 'bcrypt';
import { Prisma } from '@prisma/client';
import { prisma } from '../../config/prisma.js';
import { BadRequestError, ConflictError, NotFoundError } from '../../utils/AppError.js';

// ---------- helpers ----------

const str = (v: unknown, field: string, required = true): string | undefined => {
  if (v === undefined || v === null || v === '') {
    if (required) throw new BadRequestError(`${field} is required`);
    return undefined;
  }
  if (typeof v !== 'string') throw new BadRequestError(`${field} must be text`);
  return v.trim();
};

const int = (v: unknown, field: string, min: number, max: number, fallback?: number): number => {
  if ((v === undefined || v === null || v === '') && fallback !== undefined) return fallback;
  const n = Number(v);
  if (!Number.isInteger(n) || n < min || n > max) {
    throw new BadRequestError(`${field} must be a whole number from ${min} to ${max}`);
  }
  return n;
};

const date = (v: unknown, field: string): Date | null => {
  if (v === undefined || v === null || v === '') return null;
  const d = new Date(String(v));
  if (Number.isNaN(d.getTime())) throw new BadRequestError(`${field} is not a valid date`);
  return d;
};

/** Turns Prisma's unique / foreign key errors into friendly messages. */
async function guard<T>(work: () => Promise<T>, what: string): Promise<T> {
  try {
    return await work();
  } catch (e) {
    if (e instanceof Prisma.PrismaClientKnownRequestError) {
      if (e.code === 'P2002') throw new ConflictError(`${what} already exists`);
      if (e.code === 'P2025') throw new NotFoundError(`${what} not found`);
      if (e.code === 'P2003' || e.code === 'P2014') {
        throw new ConflictError(`${what} is still in use and cannot be removed`);
      }
    }
    throw e;
  }
}

// ---------- grading scales ----------

export interface GradeBand {
  min: number;
  letter: string;
  points: number;
  remark: string;
}

/** The scale used by Nigerian universities such as the University of Calabar. */
export const FIVE_POINT_BANDS: GradeBand[] = [
  { min: 70, letter: 'A', points: 5, remark: 'Excellent' },
  { min: 60, letter: 'B', points: 4, remark: 'Very Good' },
  { min: 50, letter: 'C', points: 3, remark: 'Good' },
  { min: 45, letter: 'D', points: 2, remark: 'Fair' },
  { min: 40, letter: 'E', points: 1, remark: 'Pass' },
  { min: 0, letter: 'F', points: 0, remark: 'Fail' },
];

function parseBands(raw: unknown): GradeBand[] {
  if (!Array.isArray(raw) || raw.length < 2) throw new BadRequestError('A grading scale needs at least two grades');
  const bands = raw.map((b, i) => ({
    min: int(b?.min, `Grade ${i + 1} minimum score`, 0, 100),
    letter: str(b?.letter, `Grade ${i + 1} letter`) as string,
    points: Number(b?.points),
    remark: str(b?.remark, `Grade ${i + 1} remark`, false) ?? '',
  }));
  if (bands.some((b) => Number.isNaN(b.points) || b.points < 0)) throw new BadRequestError('Grade points must be 0 or more');
  bands.sort((a, b) => b.min - a.min);
  if (bands[bands.length - 1]?.min !== 0) throw new BadRequestError('The lowest grade must start at 0');
  if (new Set(bands.map((b) => b.min)).size !== bands.length) throw new BadRequestError('Two grades start at the same score');
  return bands;
}

export const listGradingScales = () =>
  prisma.gradingScale.findMany({ orderBy: { name: 'asc' }, include: { _count: { select: { programmes: true } } } });

export const createGradingScale = (dto: Record<string, unknown>) =>
  guard(
    () => prisma.gradingScale.create({ data: { name: str(dto.name, 'Name') as string, bands: parseBands(dto.bands) as unknown as Prisma.InputJsonValue } }),
    'A grading scale with that name',
  );

export const updateGradingScale = (id: string, dto: Record<string, unknown>) =>
  guard(
    () => prisma.gradingScale.update({ where: { id }, data: { name: str(dto.name, 'Name') as string, bands: parseBands(dto.bands) as unknown as Prisma.InputJsonValue } }),
    'Grading scale',
  );

export const deleteGradingScale = (id: string) =>
  guard(async () => {
    await prisma.gradingScale.delete({ where: { id } });
    return { success: true };
  }, 'Grading scale');

// ---------- courses ----------

const courseInclude = { prerequisites: { select: { id: true, code: true, title: true } } } as const;

export const listCourses = () => prisma.course.findMany({ orderBy: { code: 'asc' }, include: courseInclude });

const courseData = (dto: Record<string, unknown>) => ({
  code: (str(dto.code, 'Course code') as string).toUpperCase(),
  title: str(dto.title, 'Title') as string,
  description: str(dto.description, 'Description', false) ?? null,
  creditUnits: int(dto.creditUnits, 'Credit units', 0, 20, 2),
});

const prerequisiteIds = (dto: Record<string, unknown>, selfId?: string): string[] => {
  const ids = Array.isArray(dto.prerequisiteIds) ? dto.prerequisiteIds.filter((x): x is string => typeof x === 'string') : [];
  if (selfId && ids.includes(selfId)) throw new BadRequestError('A course cannot be its own prerequisite');
  return [...new Set(ids)];
};

export const createCourse = (dto: Record<string, unknown>) =>
  guard(
    () =>
      prisma.course.create({
        data: { ...courseData(dto), prerequisites: { connect: prerequisiteIds(dto).map((id) => ({ id })) } },
        include: courseInclude,
      }),
    'A course with that code',
  );

export const updateCourse = (id: string, dto: Record<string, unknown>) =>
  guard(
    () =>
      prisma.course.update({
        where: { id },
        data: { ...courseData(dto), prerequisites: { set: prerequisiteIds(dto, id).map((p) => ({ id: p })) } },
        include: courseInclude,
      }),
    'Course',
  );

export const deleteCourse = (id: string) =>
  guard(async () => {
    await prisma.course.delete({ where: { id } });
    return { success: true };
  }, 'Course');

// ---------- programmes ----------

const programmeInclude = {
  gradingScale: { select: { id: true, name: true } },
  levels: {
    orderBy: { order: 'asc' as const },
    include: { courses: { include: { course: true }, orderBy: [{ semesterNumber: 'asc' as const }, { course: { code: 'asc' as const } }] } },
  },
};

export const DEFAULT_ASSESSMENT = [
  { name: 'Continuous assessment', weight: 30 },
  { name: 'Examination', weight: 70 },
];

export const AWARDS = ['Short course', 'Certificate', 'Diploma', 'Bachelor', 'Master'];

/** Default levels for a programme length: one level per year, two semesters each. */
function defaultLevels(durationMonths: number) {
  if (durationMonths < 12) return [{ name: 'Level 1', order: 1, semesters: 1 }];
  const years = Math.ceil(durationMonths / 12);
  return Array.from({ length: years }, (_, i) => ({ name: `Year ${i + 1}`, order: i + 1, semesters: 2 }));
}

export const listProgrammes = () =>
  prisma.programme.findMany({
    orderBy: [{ durationMonths: 'asc' }, { name: 'asc' }],
    include: { gradingScale: { select: { id: true, name: true } }, _count: { select: { levels: true } } },
  });

export async function getProgramme(id: string) {
  const programme = await prisma.programme.findUnique({ where: { id }, include: programmeInclude });
  if (!programme) throw new NotFoundError('Programme not found');
  return programme;
}

/** Score components must add up to exactly 100. */
function parseAssessment(raw: unknown) {
  if (raw === undefined || raw === null) return undefined;
  if (!Array.isArray(raw) || raw.length === 0) throw new BadRequestError('Add at least one assessment component');
  const parts = raw.map((c, i) => ({
    name: str(c?.name, `Component ${i + 1} name`) as string,
    weight: int(c?.weight, `${c?.name ?? `Component ${i + 1}`} weight`, 1, 100),
  }));
  if (parts.reduce((sum, c) => sum + c.weight, 0) !== 100) throw new BadRequestError('Assessment weights must add up to 100');
  return parts;
}

function programmeData(dto: Record<string, unknown>) {
  const award = str(dto.award, 'Award') as string;
  if (!AWARDS.includes(award)) throw new BadRequestError(`Award must be one of: ${AWARDS.join(', ')}`);
  return {
    code: (str(dto.code, 'Code') as string).toUpperCase(),
    name: str(dto.name, 'Name') as string,
    award,
    durationMonths: int(dto.durationMonths, 'Duration (months)', 1, 120),
    description: str(dto.description, 'Description', false) ?? null,
    active: dto.active === undefined ? true : Boolean(dto.active),
    gradingScaleId: str(dto.gradingScaleId, 'Grading scale', false) ?? null,
    assessment: (parseAssessment(dto.assessment) ?? DEFAULT_ASSESSMENT) as Prisma.InputJsonValue,
  };
}

export async function createProgramme(dto: Record<string, unknown>) {
  const data = programmeData(dto);
  return guard(
    () => prisma.programme.create({ data: { ...data, levels: { create: defaultLevels(data.durationMonths) } }, include: programmeInclude }),
    'A programme with that code',
  );
}

export const updateProgramme = (id: string, dto: Record<string, unknown>) =>
  guard(() => prisma.programme.update({ where: { id }, data: programmeData(dto), include: programmeInclude }), 'Programme');

export const deleteProgramme = (id: string) =>
  guard(async () => {
    await prisma.programme.delete({ where: { id } });
    return { success: true };
  }, 'Programme');

/**
 * Replaces the whole curriculum of a programme in one save:
 * its levels (years), the semesters in each, and the courses taken in each semester.
 */
export async function saveProgrammeStructure(id: string, dto: Record<string, unknown>) {
  if (!Array.isArray(dto.levels) || dto.levels.length === 0) throw new BadRequestError('Add at least one level');
  const courseIds = new Set((await prisma.course.findMany({ select: { id: true } })).map((c) => c.id));

  const levels = dto.levels.map((l: Record<string, unknown>, i: number) => {
    const semesters = int(l.semesters, `Level ${i + 1} semesters`, 1, 4, 2);
    const seen = new Set<string>();
    const courses = (Array.isArray(l.courses) ? l.courses : []).map((c: Record<string, unknown>) => {
      const courseId = str(c.courseId, 'Course') as string;
      if (!courseIds.has(courseId)) throw new BadRequestError('A chosen course no longer exists');
      if (seen.has(courseId)) throw new BadRequestError(`A course is listed twice in level ${i + 1}`);
      seen.add(courseId);
      const type = c.type === 'elective' ? 'elective' : 'core';
      return { courseId, type, semesterNumber: int(c.semesterNumber, 'Semester', 1, semesters) };
    });
    return { name: str(l.name, `Level ${i + 1} name`) as string, order: i + 1, semesters, courses };
  });

  await guard(
    () =>
      prisma.$transaction(async (tx) => {
        if (!(await tx.programme.findUnique({ where: { id } }))) throw new NotFoundError('Programme not found');
        await tx.programmeLevel.deleteMany({ where: { programmeId: id } });
        for (const level of levels) {
          await tx.programmeLevel.create({
            data: {
              programmeId: id,
              name: level.name,
              order: level.order,
              semesters: level.semesters,
              courses: { create: level.courses },
            },
          });
        }
      }),
    'Programme',
  );
  return getProgramme(id);
}

// ---------- sessions and semesters ----------

export const listSessions = () =>
  prisma.academicSession.findMany({ orderBy: { name: 'desc' }, include: { semesters: { orderBy: { number: 'asc' } } } });

/** Creates a session with its semesters (default two). */
export async function createSession(dto: Record<string, unknown>) {
  const count = int(dto.semesterCount, 'Number of semesters', 1, 4, 2);
  return guard(
    () =>
      prisma.academicSession.create({
        data: {
          name: str(dto.name, 'Session name (e.g. 2025/2026)') as string,
          startDate: date(dto.startDate, 'Start date'),
          endDate: date(dto.endDate, 'End date'),
          semesters: {
            create: Array.from({ length: count }, (_, i) => ({ number: i + 1, name: `${['First', 'Second', 'Third', 'Fourth'][i]} Semester` })),
          },
        },
        include: { semesters: { orderBy: { number: 'asc' } } },
      }),
    'A session with that name',
  );
}

export const updateSession = (id: string, dto: Record<string, unknown>) =>
  guard(
    () =>
      prisma.academicSession.update({
        where: { id },
        data: { name: str(dto.name, 'Session name') as string, startDate: date(dto.startDate, 'Start date'), endDate: date(dto.endDate, 'End date') },
        include: { semesters: { orderBy: { number: 'asc' } } },
      }),
    'Session',
  );

export const deleteSession = (id: string) =>
  guard(async () => {
    await prisma.academicSession.delete({ where: { id } });
    return { success: true };
  }, 'Session');

export const updateSemester = (id: string, dto: Record<string, unknown>) =>
  guard(
    () =>
      prisma.semester.update({
        where: { id },
        data: { name: str(dto.name, 'Name') as string, startDate: date(dto.startDate, 'Start date'), endDate: date(dto.endDate, 'End date') },
      }),
    'Semester',
  );

/** Makes one semester (and its session) the current one. Only one is current at a time. */
export async function setCurrentSemester(id: string) {
  const semester = await prisma.semester.findUnique({ where: { id } });
  if (!semester) throw new NotFoundError('Semester not found');
  await prisma.$transaction([
    prisma.semester.updateMany({ data: { current: false } }),
    prisma.academicSession.updateMany({ data: { current: false } }),
    prisma.semester.update({ where: { id }, data: { current: true } }),
    prisma.academicSession.update({ where: { id: semester.sessionId }, data: { current: true } }),
  ]);
  return { success: true };
}

// ---------- lecturers ----------

const lecturerSelect = { id: true, name: true, title: true, email: true, phone: true, active: true, createdAt: true } as const;

export const listLecturers = () =>
  prisma.lecturer.findMany({ orderBy: { name: 'asc' }, select: { ...lecturerSelect, _count: { select: { offerings: true } } } });

export async function createLecturer(dto: Record<string, unknown>) {
  const password = str(dto.password, 'Password') as string;
  if (password.length < 8) throw new BadRequestError('Password must be at least 8 characters');
  return guard(
    async () =>
      prisma.lecturer.create({
        data: {
          name: str(dto.name, 'Name') as string,
          title: str(dto.title, 'Title', false) ?? null,
          email: (str(dto.email, 'Email') as string).toLowerCase(),
          phone: str(dto.phone, 'Phone', false) ?? null,
          passwordHash: await bcrypt.hash(password, 10),
        },
        select: lecturerSelect,
      }),
    'A lecturer with that email',
  );
}

export async function updateLecturer(id: string, dto: Record<string, unknown>) {
  const password = str(dto.password, 'Password', false);
  if (password !== undefined && password.length < 8) throw new BadRequestError('Password must be at least 8 characters');
  return guard(
    async () =>
      prisma.lecturer.update({
        where: { id },
        data: {
          name: str(dto.name, 'Name') as string,
          title: str(dto.title, 'Title', false) ?? null,
          email: (str(dto.email, 'Email') as string).toLowerCase(),
          phone: str(dto.phone, 'Phone', false) ?? null,
          active: dto.active === undefined ? true : Boolean(dto.active),
          ...(password ? { passwordHash: await bcrypt.hash(password, 10) } : {}),
        },
        select: lecturerSelect,
      }),
    'Lecturer',
  );
}

export const deleteLecturer = (id: string) =>
  guard(async () => {
    await prisma.lecturer.delete({ where: { id } });
    return { success: true };
  }, 'Lecturer');

// ---------- course offerings ----------

const offeringInclude = {
  course: true,
  lecturer: { select: { id: true, name: true, title: true } },
} as const;

export const listOfferings = (semesterId: string) =>
  prisma.courseOffering.findMany({ where: { semesterId }, orderBy: { course: { code: 'asc' } }, include: offeringInclude });

/**
 * Creates the offerings of a semester from the programme curricula: every course
 * placed in the same semester number (1, 2...) of any level becomes an offering.
 * Safe to run again; existing offerings and their lecturers are kept.
 */
export async function generateOfferings(semesterId: string) {
  const semester = await prisma.semester.findUnique({ where: { id: semesterId } });
  if (!semester) throw new NotFoundError('Semester not found');
  const items = await prisma.curriculumCourse.findMany({
    where: { semesterNumber: semester.number, level: { programme: { active: true } } },
    select: { courseId: true },
  });
  const courseIds = [...new Set(items.map((i) => i.courseId))];
  const result = await prisma.courseOffering.createMany({
    data: courseIds.map((courseId) => ({ courseId, semesterId })),
    skipDuplicates: true,
  });
  return { created: result.count, total: courseIds.length };
}

export async function addOffering(semesterId: string, dto: Record<string, unknown>) {
  return guard(
    () =>
      prisma.courseOffering.create({
        data: { semesterId, courseId: str(dto.courseId, 'Course') as string, lecturerId: str(dto.lecturerId, 'Lecturer', false) ?? null },
        include: offeringInclude,
      }),
    'That course is already offered this semester, or it',
  );
}

export const assignLecturer = (id: string, dto: Record<string, unknown>) =>
  guard(
    () =>
      prisma.courseOffering.update({
        where: { id },
        data: { lecturerId: str(dto.lecturerId, 'Lecturer', false) ?? null },
        include: offeringInclude,
      }),
    'Course offering',
  );

export const deleteOffering = (id: string) =>
  guard(async () => {
    await prisma.courseOffering.delete({ where: { id } });
    return { success: true };
  }, 'Course offering');

// ---------- first-run defaults ----------

/** Programmes offered by the seminary (from its prospectus). */
const PROSPECTUS: [string, string, string, number][] = [
  ['PCC', 'Pastoral Care and Counselling', 'Short course', 6],
  ['CIM', 'Certificate in Ministry', 'Certificate', 12],
  ['PDTRS', 'Pre-Diploma in Theology and Religious Studies', 'Certificate', 12],
  ['DIP.TH', 'Diploma in Theology', 'Diploma', 24],
  ['DIP.REL', 'Diploma in Religious Studies', 'Diploma', 24],
  ['B.TH', 'Bachelor of Theology', 'Bachelor', 48],
  ['B.REL', 'Bachelor of Religious Studies', 'Bachelor', 48],
  ['M.TH', 'Master of Theology', 'Master', 24],
  ['M.C.E', 'Master of Christian Education', 'Master', 24],
  ['M.A', 'Master of Ministerial Studies', 'Master', 24],
];

/** Creates the standard grading scale and the prospectus programmes on an empty database. */
export async function ensureAcademicDefaults() {
  let scale = await prisma.gradingScale.findFirst({ where: { name: 'Standard 5-point' } });
  if (!scale) scale = await prisma.gradingScale.create({ data: { name: 'Standard 5-point', bands: FIVE_POINT_BANDS as unknown as Prisma.InputJsonValue } });
  if ((await prisma.programme.count()) > 0) return;
  for (const [code, name, award, durationMonths] of PROSPECTUS) {
    await prisma.programme.create({
      data: { code, name, award, durationMonths, gradingScaleId: scale.id, assessment: DEFAULT_ASSESSMENT as Prisma.InputJsonValue, levels: { create: defaultLevels(durationMonths) } },
    });
  }
  console.log(`Academics: created ${PROSPECTUS.length} programmes from the prospectus`);
}
