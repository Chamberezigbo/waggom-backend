import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { prisma } from '../../config/prisma.js';
import { BadRequestError, UnauthorizedError } from '../../utils/AppError.js';

const JWT_SECRET = process.env.JWT_SECRET ?? 'dev_secret';
// A real hash, so an unknown email takes as long to reject as a wrong password.
const DUMMY_HASH = bcrypt.hashSync('not-a-real-password', 10);

/** Student login: email and the password the administrator generated at enrolment. */
export async function studentLogin(email: string, password: string) {
  if (!email || !email.includes('@') || !password) {
    throw new BadRequestError('Email and password are required');
  }

  const student = await prisma.student.findFirst({
    where: { admission: { email: email.trim() } },
    include: { admission: { select: { id: true, firstname: true, surname: true, email: true } }, programme: { select: { name: true, code: true } } },
  });

  const ok = await bcrypt.compare(password, student?.passwordHash ?? DUMMY_HASH);
  if (!student || !ok) throw new UnauthorizedError('Wrong email or password, or you have not been enrolled yet');
  if (student.status === 'suspended' || student.status === 'withdrawn') {
    throw new UnauthorizedError('This student account is not active. Please contact the administrator.');
  }

  const token = jwt.sign({ sub: student.id, role: 'student' }, JWT_SECRET, { expiresIn: '1d' });
  return {
    token,
    admission: student.admission,
    student: { id: student.id, matricNo: student.matricNo, programme: student.programme },
  };
}

export async function changeStudentPassword(studentId: string, currentPassword: string, newPassword: string) {
  if (!newPassword || newPassword.length < 8) throw new BadRequestError('New password must be at least 8 characters');
  const student = await prisma.student.findUnique({ where: { id: studentId } });
  if (!student || !(await bcrypt.compare(currentPassword ?? '', student.passwordHash))) {
    throw new UnauthorizedError('Your current password is wrong');
  }
  await prisma.student.update({ where: { id: studentId }, data: { passwordHash: await bcrypt.hash(newPassword, 10) } });
  return { success: true };
}
