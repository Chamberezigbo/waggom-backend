import { prisma } from '../../config/prisma.js';
import { BadRequestError, NotFoundError } from '../../utils/AppError.js';
import { academicRecord } from '../resultsService.js';

interface Me {
  id: string;
  programmeId: string;
  levelId: string;
}

export async function getProfile(studentId: string) {
  const student = await prisma.student.findUnique({
    where: { id: studentId },
    select: {
      id: true,
      matricNo: true,
      status: true,
      admission: { select: { firstname: true, surname: true, email: true } },
      programme: { select: { id: true, code: true, name: true, award: true } },
      level: { select: { id: true, name: true } },
    },
  });
  if (!student) throw new NotFoundError('Student not found');
  const semester = await prisma.semester.findFirst({ where: { current: true }, select: { id: true, name: true, number: true, session: { select: { name: true } } } });
  return { ...student, currentSemester: semester };
}

/**
 * Courses the student may sign up for now: what the programme places in this level
 * and this semester number, plus carryovers (failed courses) that are offered again,
 * each checked against its prerequisites.
 */
export async function getRegistration(me: Me) {
  const semester = await prisma.semester.findFirst({ where: { current: true }, select: { id: true, name: true, number: true, session: { select: { name: true } } } });
  if (!semester) return { semester: null, courses: [], totalUnits: 0 };

  const record = await academicRecord(me.id);
  const passed = new Set(record.passedCourseIds);
  const carryIds = record.carryover.map((c) => c.courseId);

  const curriculum = await prisma.curriculumCourse.findMany({
    where: { levelId: me.levelId, semesterNumber: semester.number },
    select: { type: true, courseId: true },
  });
  const typeOf = new Map<string, string>(curriculum.map((c) => [c.courseId, c.type]));
  for (const id of carryIds) typeOf.set(id, 'carryover');

  const offerings = await prisma.courseOffering.findMany({
    where: { semesterId: semester.id, courseId: { in: [...typeOf.keys()] } },
    include: {
      course: { select: { id: true, code: true, title: true, creditUnits: true, prerequisites: { select: { id: true, code: true } } } },
      lecturer: { select: { name: true, title: true } },
      registrations: { where: { studentId: me.id }, select: { id: true } },
    },
    orderBy: { course: { code: 'asc' } },
  });
  const courses = offerings.map((o) => ({
    offeringId: o.id,
    course: { id: o.course.id, code: o.course.code, title: o.course.title, creditUnits: o.course.creditUnits },
    lecturer: o.lecturer,
    type: typeOf.get(o.courseId) ?? 'core',
    registered: o.registrations.length > 0,
    // Prerequisites the student has not passed yet
    missing: o.course.prerequisites.filter((p) => !passed.has(p.id)).map((p) => p.code),
  }));
  return { semester, courses, totalUnits: courses.filter((c) => c.registered).reduce((s, c) => s + c.course.creditUnits, 0) };
}

/** The offering must be in the student's own list for the current semester. */
async function eligibleOffering(me: Me, offeringId: string) {
  const reg = await getRegistration(me);
  const found = reg.courses.find((c) => c.offeringId === offeringId);
  if (!found) throw new BadRequestError('That course is not open for registration for your programme and level right now');
  return found;
}

export async function register(me: Me, offeringId: string) {
  if (!offeringId) throw new BadRequestError('Choose a course');
  const found = await eligibleOffering(me, offeringId);
  if (found.missing.length > 0 && !found.registered) throw new BadRequestError(`You must pass ${found.missing.join(', ')} before taking ${found.course.code}`);
  await prisma.courseRegistration.upsert({
    where: { studentId_offeringId: { studentId: me.id, offeringId } },
    create: { studentId: me.id, offeringId },
    update: {},
  });
  return getRegistration(me);
}

export async function registerAllCore(me: Me) {
  const reg = await getRegistration(me);
  // Carryovers count as core: they must be repeated. Courses with unmet prerequisites are skipped.
  const core = reg.courses.filter((c) => c.type !== 'elective' && !c.registered && c.missing.length === 0);
  await prisma.courseRegistration.createMany({ data: core.map((c) => ({ studentId: me.id, offeringId: c.offeringId })), skipDuplicates: true });
  return getRegistration(me);
}

export async function drop(me: Me, offeringId: string) {
  const found = await eligibleOffering(me, offeringId);
  if (found.type !== 'elective') throw new BadRequestError('Core and carryover courses cannot be dropped. Please speak to the administrator.');
  await prisma.courseRegistration.deleteMany({ where: { studentId: me.id, offeringId } });
  return getRegistration(me);
}

/** Every course the student has registered for, newest semester first. */
export async function myCourses(studentId: string) {
  const regs = await prisma.courseRegistration.findMany({
    where: { studentId },
    orderBy: [{ offering: { semester: { current: 'desc' } } }, { createdAt: 'desc' }],
    include: {
      offering: {
        include: {
          course: { select: { code: true, title: true, creditUnits: true } },
          lecturer: { select: { name: true, title: true } },
          semester: { select: { name: true, current: true, session: { select: { name: true } } } },
          _count: { select: { materials: true } },
        },
      },
    },
  });
  return regs.map((r) => ({ offeringId: r.offeringId, ...r.offering, registrations: undefined }));
}

export async function myCourse(studentId: string, offeringId: string) {
  const reg = await prisma.courseRegistration.findUnique({
    where: { studentId_offeringId: { studentId, offeringId } },
    include: {
      offering: {
        include: {
          course: { select: { code: true, title: true, description: true, creditUnits: true } },
          lecturer: { select: { name: true, title: true } },
          semester: { select: { name: true, session: { select: { name: true } } } },
          weeks: { orderBy: { number: 'asc' } },
          materials: { orderBy: [{ weekNumber: 'asc' }, { createdAt: 'asc' }] },
        },
      },
    },
  });
  if (!reg) throw new NotFoundError('You are not registered for this course');
  return reg.offering;
}

/** Approved results by semester with GPA and CGPA, and any carryover courses. */
export async function myResults(studentId: string) {
  const { passedCourseIds: _passed, ...record } = await academicRecord(studentId);
  return record;
}
