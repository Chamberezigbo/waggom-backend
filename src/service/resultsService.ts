import { Prisma } from '@prisma/client';
import { prisma } from '../config/prisma.js';
import { BadRequestError, NotFoundError } from '../utils/AppError.js';
import { DEFAULT_ASSESSMENT, type GradeBand } from './admin/academicService.js';

export interface Component {
  name: string;
  weight: number;
}

const componentsOf = (raw: unknown): Component[] => (Array.isArray(raw) && raw.length > 0 ? (raw as Component[]) : DEFAULT_ASSESSMENT);

/** The grade a score earns: the highest band whose minimum the score reaches. */
export function gradeFor(total: number, bands: GradeBand[]) {
  return [...bands].sort((a, b) => b.min - a.min).find((b) => total >= b.min) ?? null;
}

const round = (n: number, places = 2) => Math.round(n * 10 ** places) / 10 ** places;

// ---------- lecturer: the score sheet of one course ----------

export async function getSheet(offeringId: string) {
  const regs = await prisma.courseRegistration.findMany({
    where: { offeringId },
    include: {
      result: true,
      student: {
        select: {
          id: true,
          matricNo: true,
          admission: { select: { firstname: true, surname: true } },
          programme: { select: { id: true, code: true, name: true, assessment: true, gradingScale: { select: { id: true } } } },
        },
      },
    },
    orderBy: { student: { matricNo: 'asc' } },
  });

  const groups = new Map<string, { programme: { id: string; code: string; name: string }; hasScale: boolean; components: Component[]; students: unknown[] }>();
  for (const r of regs) {
    const p = r.student.programme;
    if (!groups.has(p.id)) {
      groups.set(p.id, { programme: { id: p.id, code: p.code, name: p.name }, hasScale: !!p.gradingScale, components: componentsOf(p.assessment), students: [] });
    }
    groups.get(p.id)!.students.push({
      registrationId: r.id,
      matricNo: r.student.matricNo,
      name: `${r.student.admission.surname} ${r.student.admission.firstname}`,
      scores: (r.result?.scores as Record<string, number | null> | undefined) ?? {},
      total: r.result?.total ?? null,
      grade: r.result?.grade ?? null,
      status: r.result?.status ?? 'draft',
      note: r.result?.note ?? null,
    });
  }
  return [...groups.values()];
}

/** Saves scores as drafts. Rows already submitted or approved are locked and reported, not changed. */
export async function saveScores(offeringId: string, entries: unknown) {
  if (!Array.isArray(entries) || entries.length === 0) throw new BadRequestError('Nothing to save');
  const regs = await prisma.courseRegistration.findMany({
    where: { offeringId },
    include: { result: true, student: { select: { programme: { select: { assessment: true, gradingScale: { select: { bands: true } } } } } } },
  });
  const byId = new Map(regs.map((r) => [r.id, r]));
  let saved = 0;
  const locked: string[] = [];

  for (const entry of entries as { registrationId?: string; scores?: Record<string, unknown> }[]) {
    const reg = entry.registrationId ? byId.get(entry.registrationId) : undefined;
    if (!reg) throw new BadRequestError('A student in the list is not registered for this course');
    if (reg.result && reg.result.status !== 'draft') {
      locked.push(reg.id);
      continue;
    }
    const components = componentsOf(reg.student.programme.assessment);
    const scores: Record<string, number | null> = {};
    for (const c of components) {
      const raw = entry.scores?.[c.name];
      if (raw === undefined || raw === null || raw === '') {
        scores[c.name] = null;
        continue;
      }
      const n = Number(raw);
      if (Number.isNaN(n) || n < 0 || n > c.weight) throw new BadRequestError(`${c.name} must be a number from 0 to ${c.weight}`);
      scores[c.name] = round(n);
    }
    const complete = components.every((c) => scores[c.name] !== null);
    const total = complete ? round(components.reduce((sum, c) => sum + (scores[c.name] as number), 0)) : null;
    const bands = reg.student.programme.gradingScale?.bands as unknown as GradeBand[] | undefined;
    const band = total !== null && bands ? gradeFor(total, bands) : null;

    await prisma.result.upsert({
      where: { registrationId: reg.id },
      create: { registrationId: reg.id, scores, total, grade: band?.letter ?? null, points: band?.points ?? null },
      update: { scores, total, grade: band?.letter ?? null, points: band?.points ?? null, note: null },
    });
    saved++;
  }
  return { saved, locked: locked.length };
}

/** Sends every draft of the course to the admin. All students must have complete scores. */
export async function submitScores(offeringId: string) {
  const regs = await prisma.courseRegistration.findMany({
    where: { offeringId },
    include: { result: true, student: { select: { programme: { select: { gradingScale: { select: { id: true } } } } } } },
  });
  if (regs.length === 0) throw new BadRequestError('No student has registered for this course');
  if (regs.some((r) => !r.student.programme.gradingScale)) throw new BadRequestError('A programme in this class has no grading scale yet. Please ask the administrator to set one.');
  const incomplete = regs.filter((r) => !r.result || r.result.total === null);
  if (incomplete.length > 0) throw new BadRequestError(`${incomplete.length} student${incomplete.length === 1 ? ' has' : 's have'} incomplete scores. Fill in every score (use 0 for none) and save first.`);
  const drafts = regs.filter((r) => r.result!.status === 'draft');
  if (drafts.length === 0) throw new BadRequestError('Nothing to submit: everything is already submitted or approved');
  await prisma.result.updateMany({ where: { id: { in: drafts.map((r) => r.result!.id) } }, data: { status: 'submitted', submittedAt: new Date(), note: null } });
  return { submitted: drafts.length };
}

// ---------- admin: approval ----------

/** Courses with results waiting for approval (or all with results when `all`). */
export async function listSubmissions(all = false) {
  const results = await prisma.result.findMany({
    where: { status: all ? { in: ['submitted', 'approved'] } : 'submitted' },
    select: {
      status: true,
      registration: { select: { offering: { select: { id: true, course: { select: { code: true, title: true } }, lecturer: { select: { name: true } }, semester: { select: { name: true, session: { select: { name: true } } } } } } } },
    },
  });
  const map = new Map<string, { offeringId: string; course: unknown; lecturer: unknown; semester: unknown; submitted: number; approved: number }>();
  for (const r of results) {
    const o = r.registration.offering;
    if (!map.has(o.id)) map.set(o.id, { offeringId: o.id, course: o.course, lecturer: o.lecturer, semester: o.semester, submitted: 0, approved: 0 });
    map.get(o.id)![r.status === 'approved' ? 'approved' : 'submitted']++;
  }
  return [...map.values()];
}

export async function approveOffering(offeringId: string) {
  const results = await prisma.result.findMany({
    where: { status: 'submitted', registration: { offeringId } },
    include: { registration: { select: { student: { select: { programme: { select: { gradingScale: { select: { bands: true } } } } } } } } },
  });
  if (results.length === 0) throw new NotFoundError('No submitted results for this course');
  await prisma.$transaction(
    results.map((r) => {
      // The grade is worked out again now, so a scale edited after entry is respected.
      const bands = r.registration.student.programme.gradingScale?.bands as unknown as GradeBand[] | undefined;
      const band = r.total !== null && bands ? gradeFor(r.total, bands) : null;
      return prisma.result.update({
        where: { id: r.id },
        data: { status: 'approved', approvedAt: new Date(), grade: band?.letter ?? r.grade, points: band?.points ?? r.points },
      });
    }),
  );
  return { approved: results.length };
}

export async function returnOffering(offeringId: string, note: unknown) {
  const text = typeof note === 'string' ? note.trim().slice(0, 1000) : '';
  if (!text) throw new BadRequestError('Tell the lecturer what to correct');
  const r = await prisma.result.updateMany({ where: { status: 'submitted', registration: { offeringId } }, data: { status: 'draft', note: text, submittedAt: null } });
  if (r.count === 0) throw new NotFoundError('No submitted results for this course');
  return { returned: r.count };
}

// ---------- the academic record (students, and transcripts later) ----------

export interface RecordCourse {
  code: string;
  title: string;
  units: number;
  total: number;
  grade: string;
  points: number;
  passed: boolean;
}

export interface SemesterRecord {
  session: string;
  semester: string;
  courses: RecordCourse[];
  units: number;
  gpa: number;
}

const gpa = (courses: { units: number; points: number }[]) => {
  const units = courses.reduce((s, c) => s + c.units, 0);
  return units === 0 ? 0 : round(courses.reduce((s, c) => s + c.units * c.points, 0) / units);
};

/** Approved results only, by semester, with GPA per semester and the cumulative CGPA. */
export async function academicRecord(studentId: string) {
  const results = await prisma.result.findMany({
    where: { status: 'approved', registration: { studentId } },
    include: {
      registration: {
        select: {
          offering: { select: { courseId: true, course: { select: { code: true, title: true, creditUnits: true } }, semester: { select: { id: true, name: true, number: true, session: { select: { name: true } } } } } },
        },
      },
    },
  });

  type Row = RecordCourse & { courseId: string; semesterId: string; session: string; semester: string; order: string };
  const rows: Row[] = results.map((r) => {
    const o = r.registration.offering;
    return {
      courseId: o.courseId,
      semesterId: o.semester.id,
      session: o.semester.session.name,
      semester: o.semester.name,
      order: `${o.semester.session.name}-${o.semester.number}`,
      code: o.course.code,
      title: o.course.title,
      units: o.course.creditUnits,
      total: r.total ?? 0,
      grade: r.grade ?? '-',
      points: r.points ?? 0,
      passed: (r.points ?? 0) > 0,
    };
  });
  rows.sort((a, b) => a.order.localeCompare(b.order) || a.code.localeCompare(b.code));

  const semesters = new Map<string, SemesterRecord>();
  for (const row of rows) {
    if (!semesters.has(row.semesterId)) semesters.set(row.semesterId, { session: row.session, semester: row.semester, courses: [], units: 0, gpa: 0 });
    semesters.get(row.semesterId)!.courses.push(row);
  }
  const list = [...semesters.values()].map((s) => ({ ...s, units: s.courses.reduce((n, c) => n + c.units, 0), gpa: gpa(s.courses) }));

  // A repeated course counts once, with its latest attempt.
  const latest = new Map<string, Row>();
  for (const row of rows) latest.set(row.courseId, row);
  const counted = [...latest.values()];

  // Carryover: failed and not passed in any later attempt.
  const carryover = counted.filter((r) => !r.passed).map((r) => ({ courseId: r.courseId, code: r.code, title: r.title, units: r.units }));

  return {
    semesters: list,
    cgpa: gpa(counted),
    unitsPassed: counted.filter((r) => r.passed).reduce((n, r) => n + r.units, 0),
    unitsAttempted: counted.reduce((n, r) => n + r.units, 0),
    carryover,
    passedCourseIds: counted.filter((r) => r.passed).map((r) => r.courseId),
  };
}

export type { Prisma };
