import type { Request, Response, NextFunction } from 'express';
import * as academics from '../../service/admin/academicService.js';
import * as results from '../../service/resultsService.js';
import * as students from '../../service/admin/studentAdminService.js';

type Handler = (req: Request) => Promise<unknown>;

/** Wraps a service call: sends `{ success, data }` or passes the error on. */
const handle = (fn: Handler, status = 200) => async (req: Request, res: Response, next: NextFunction) => {
  try {
    res.status(status).json({ success: true, data: await fn(req) });
  } catch (err) {
    next(err);
  }
};

const id = (req: Request) => req.params.id as string;
const body = (req: Request) => (req.body ?? {}) as Record<string, unknown>;

export const gradingScales = {
  list: handle(() => academics.listGradingScales()),
  create: handle((req) => academics.createGradingScale(body(req)), 201),
  update: handle((req) => academics.updateGradingScale(id(req), body(req))),
  remove: handle((req) => academics.deleteGradingScale(id(req))),
};

export const courses = {
  list: handle(() => academics.listCourses()),
  create: handle((req) => academics.createCourse(body(req)), 201),
  update: handle((req) => academics.updateCourse(id(req), body(req))),
  remove: handle((req) => academics.deleteCourse(id(req))),
};

export const programmes = {
  list: handle(() => academics.listProgrammes()),
  get: handle((req) => academics.getProgramme(id(req))),
  create: handle((req) => academics.createProgramme(body(req)), 201),
  update: handle((req) => academics.updateProgramme(id(req), body(req))),
  remove: handle((req) => academics.deleteProgramme(id(req))),
  saveStructure: handle((req) => academics.saveProgrammeStructure(id(req), body(req))),
  awards: handle(async () => academics.AWARDS),
};

export const sessions = {
  list: handle(() => academics.listSessions()),
  create: handle((req) => academics.createSession(body(req)), 201),
  update: handle((req) => academics.updateSession(id(req), body(req))),
  remove: handle((req) => academics.deleteSession(id(req))),
  updateSemester: handle((req) => academics.updateSemester(id(req), body(req))),
  setCurrent: handle((req) => academics.setCurrentSemester(id(req))),
};

export const lecturers = {
  list: handle(() => academics.listLecturers()),
  create: handle((req) => academics.createLecturer(body(req)), 201),
  update: handle((req) => academics.updateLecturer(id(req), body(req))),
  remove: handle((req) => academics.deleteLecturer(id(req))),
};

export const offerings = {
  list: handle((req) => academics.listOfferings(id(req))),
  generate: handle((req) => academics.generateOfferings(id(req))),
  add: handle((req) => academics.addOffering(id(req), body(req)), 201),
  assign: handle((req) => academics.assignLecturer(id(req), body(req))),
  remove: handle((req) => academics.deleteOffering(id(req))),
};

const q = (req: Request, key: string) => (typeof req.query[key] === 'string' && req.query[key] ? (req.query[key] as string) : undefined);

export const studentsAdmin = {
  list: handle((req) => students.listStudents({ programmeId: q(req, 'programmeId'), status: q(req, 'status'), search: q(req, 'search') })),
  applicants: handle(() => students.listApplicants()),
  enrol: handle((req) => students.enrolStudent(body(req)), 201),
  update: handle((req) => students.updateStudent(id(req), body(req))),
  resetPassword: handle((req) => students.resetStudentPassword(id(req))),
};

export const resultsAdmin = {
  list: handle((req) => results.listSubmissions(req.query.all === 'true')),
  sheet: handle((req) => results.getSheet(id(req))),
  approve: handle((req) => results.approveOffering(id(req))),
  returnBack: handle((req) => results.returnOffering(id(req), body(req).note)),
};
