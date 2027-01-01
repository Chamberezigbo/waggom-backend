import type { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { UnauthorizedError } from '../utils/AppError.js';
import { prisma } from '../config/prisma.js'

const JWT_SECRET = process.env.JWT_SECRET ?? 'dev_secret';

export interface AuthRequest extends Request {
  user?: { sub: string; email?: string; role?: string };
}

export function requireAdmin(req: AuthRequest, _res: Response, next: NextFunction) {
  const auth = req.headers.authorization;
  if (!auth || !auth.startsWith('Bearer ')) {
    return next(new UnauthorizedError('Missing or invalid Authorization header'));
  }

  const token = auth.slice(7);
  try {
    const payload = jwt.verify(token, JWT_SECRET) as unknown as { sub: string; email?: string; role?: string };
    if (payload.role !== 'admin') return next(new UnauthorizedError('Insufficient permissions'));
    req.user = payload;
    next();
  } catch (err) {
    return next(new UnauthorizedError('Invalid or expired token'));
  }
}

/** Lets a logged-in, enrolled student through. The account is checked on every request. */
export async function requireStudent(req: Request, _res: Response, next: NextFunction) {
  const auth = req.headers.authorization;
  if (!auth || !auth.startsWith('Bearer ')) {
    return next(new UnauthorizedError('Missing or invalid Authorization header'));
  }
  try {
    const payload = jwt.verify(auth.slice(7).trim(), JWT_SECRET) as unknown as { sub: string; role?: string };
    if (payload.role !== 'student') return next(new UnauthorizedError('Insufficient permissions'));
    const student = await prisma.student.findUnique({
      where: { id: payload.sub },
      select: { id: true, status: true, programmeId: true, levelId: true },
    });
    if (!student || student.status === 'suspended' || student.status === 'withdrawn') {
      return next(new UnauthorizedError('This student account is not active. Please contact the administrator.'));
    }
    (req as AuthRequest & { student?: typeof student }).student = student;
    next();
  } catch {
    return next(new UnauthorizedError('Invalid or expired token'));
  }
}

/** Lets a logged-in lecturer through. Checks the account is still active on every request. */
export async function requireLecturer(req: AuthRequest, _res: Response, next: NextFunction) {
  const auth = req.headers.authorization;
  if (!auth || !auth.startsWith('Bearer ')) {
    return next(new UnauthorizedError('Missing or invalid Authorization header'));
  }
  try {
    const payload = jwt.verify(auth.slice(7), JWT_SECRET) as unknown as { sub: string; email?: string; role?: string };
    if (payload.role !== 'lecturer') return next(new UnauthorizedError('Insufficient permissions'));
    const lecturer = await prisma.lecturer.findUnique({ where: { id: payload.sub }, select: { active: true } });
    if (!lecturer?.active) return next(new UnauthorizedError('This account is switched off'));
    req.user = payload;
    next();
  } catch {
    return next(new UnauthorizedError('Invalid or expired token'));
  }
}
