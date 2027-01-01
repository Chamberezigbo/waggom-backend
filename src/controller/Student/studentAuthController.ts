import type { Request, Response, NextFunction } from 'express';
import { changeStudentPassword, studentLogin } from '../../service/student/studentAuthService.js';

export const studentLoginController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email, password } = req.body ?? {};
    const result = await studentLogin(email, password);
    res.json({ success: true, message: 'Login successful', data: result });
  } catch (err) {
    next(err);
  }
};

export const studentChangePasswordController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { currentPassword, newPassword } = req.body ?? {};
    const student = (req as Request & { student?: { id: string } }).student!;
    res.json({ success: true, data: await changeStudentPassword(student.id, currentPassword, newPassword) });
  } catch (err) {
    next(err);
  }
};
