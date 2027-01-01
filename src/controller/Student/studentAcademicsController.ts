import type { Request, Response, NextFunction } from 'express';
import * as academics from '../../service/student/studentAcademicsService.js';

interface Me {
  id: string;
  programmeId: string;
  levelId: string;
}
type Handler = (me: Me, req: Request) => Promise<unknown>;

const handle = (fn: Handler, status = 200) => async (req: Request, res: Response, next: NextFunction) => {
  try {
    const me = (req as Request & { student: Me }).student;
    res.status(status).json({ success: true, data: await fn(me, req) });
  } catch (err) {
    next(err);
  }
};

const id = (req: Request) => req.params.id as string;

export const studentAcademics = {
  profile: handle((me) => academics.getProfile(me.id)),
  registration: handle((me) => academics.getRegistration(me)),
  register: handle((me, req) => academics.register(me, String(req.body?.offeringId ?? ''))),
  registerAllCore: handle((me) => academics.registerAllCore(me)),
  drop: handle((me, req) => academics.drop(me, id(req))),
  results: handle((me) => academics.myResults(me.id)),
  myCourses: handle((me) => academics.myCourses(me.id)),
  myCourse: handle((me, req) => academics.myCourse(me.id, id(req))),
};
