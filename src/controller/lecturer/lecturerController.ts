import type { Request, Response, NextFunction } from 'express';
import type { AuthRequest } from '../../middleware/auth.js';
import * as lecturers from '../../service/lecturer/lecturerService.js';
import * as results from '../../service/resultsService.js';

type Handler = (req: AuthRequest) => Promise<unknown>;

const handle = (fn: Handler, status = 200) => async (req: Request, res: Response, next: NextFunction) => {
  try {
    res.status(status).json({ success: true, data: await fn(req as AuthRequest) });
  } catch (err) {
    next(err);
  }
};

const me = (req: AuthRequest) => req.user!.sub;
const id = (req: Request) => req.params.id as string;
const body = (req: Request) => (req.body ?? {}) as Record<string, unknown>;

export const lecturerController = {
  login: handle((req) => lecturers.login(body(req))),
  me: handle((req) => lecturers.getMe(me(req))),
  changePassword: handle((req) => lecturers.changePassword(me(req), body(req))),
  listOfferings: handle((req) => lecturers.listMyOfferings(me(req))),
  getOffering: handle((req) => lecturers.getMyOffering(me(req), id(req))),
  sheet: handle((req) => lecturers.ownThen(me(req), id(req), () => results.getSheet(id(req)))),
  saveScores: handle((req) => lecturers.ownThen(me(req), id(req), () => results.saveScores(id(req), body(req).entries))),
  submitScores: handle((req) => lecturers.ownThen(me(req), id(req), () => results.submitScores(id(req)))),
  classList: handle((req) => lecturers.classList(me(req), id(req))),
  saveOutline: handle((req) => lecturers.saveOutline(me(req), id(req), body(req))),
  addMaterial: handle((req) => lecturers.addMaterial(me(req), id(req), body(req)), 201),
  updateMaterial: handle((req) => lecturers.updateMaterial(me(req), id(req), body(req))),
  deleteMaterial: handle((req) => lecturers.deleteMaterial(me(req), id(req))),
};
