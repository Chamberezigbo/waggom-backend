import bcrypt from 'bcrypt';
import crypto from 'node:crypto';
import { Prisma } from '@prisma/client';
import { prisma } from '../../config/prisma.js';
import { BadRequestError, ConflictError, NotFoundError } from '../../utils/AppError.js';

const STATUSES = ['active', 'suspended', 'graduated', 'withdrawn'];

/** A readable password without look-alike characters (no 0/O, 1/l/I). */
export function generatePassword(length = 10): string {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789';
  return Array.from(crypto.randomBytes(length), (b) => alphabet[b % alphabet.length]).join('');
}

const studentInclude = {
  admission: { select: { id: true, firstname: true, surname: true, otherNames: true, email: true, phone: true, gender: true } },
  programme: { select: { id: true, code: true, name: true } },
  level: { select: { id: true, name: true, order: true } },
  _count: { select: { registrations: true } },
} as const;

export const listStudents = (filter: { programmeId?: string | undefined; status?: string | undefined; search?: string | undefined }) =>
  prisma.student.findMany({
    where: {
      ...(filter.programmeId ? { programmeId: filter.programmeId } : {}),
      ...(filter.status ? { status: filter.status } : {}),
      ...(filter.search
        ? {
            OR: [
              { matricNo: { contains: filter.search } },
              { admission: { firstname: { contains: filter.search } } },
              { admission: { surname: { contains: filter.search } } },
              { admission: { email: { contains: filter.search } } },
            ],
          }
        : {}),
    },
    orderBy: { matricNo: 'asc' },
    include: studentInclude,
  });

// Words of a programme name that say nothing about which programme it is.
const FILLER = new Set(['of', 'in', 'and', 'the', 'bachelor', 'master', 'diploma', 'certificate', 'pre-diploma']);

/**
 * Approved applications that are not students yet, each with the programmes that
 * look like what the applicant asked for (by name and by level) so the admin can confirm.
 */
export async function listApplicants() {
  const [admissions, programmes] = await Promise.all([
    prisma.admission.findMany({ where: { status: 'approved', student: null }, orderBy: { createdAt: 'asc' } }),
    prisma.programme.findMany({ where: { active: true }, select: { id: true, code: true, name: true, award: true } }),
  ]);

  const awardsFor = (level: string): string[] => {
    const l = level.toLowerCase();
    if (l.includes('master') || l.includes('postgraduate')) return ['Master'];
    if (l.includes('undergraduate') || l.includes('bachelor') || l.includes('degree')) return ['Bachelor'];
    if (l.includes('diploma')) return ['Diploma'];
    if (l.includes('certificate')) return ['Certificate', 'Short course'];
    return [];
  };

  return admissions.map((a) => {
    const wanted = a.programmeChoice.toLowerCase().split(/\s+/).filter((w) => w && !FILLER.has(w));
    const awards = awardsFor(a.programmeLevel);
    const suggested = programmes
      .filter((p) => (awards.length === 0 || awards.includes(p.award)) && wanted.some((w) => p.name.toLowerCase().includes(w)))
      .map((p) => p.id);
    return {
      id: a.id,
      firstname: a.firstname,
      surname: a.surname,
      email: a.email,
      phone: a.phone,
      programmeLevel: a.programmeLevel,
      programmeChoice: a.programmeChoice,
      appliedOn: a.createdAt,
      suggestedProgrammeIds: suggested,
    };
  });
}

/** WATHS/26/B.TH/003: year, programme code and the next number for that programme and year. */
async function nextMatricNo(programmeCode: string, tx: Prisma.TransactionClient) {
  const yy = String(new Date().getFullYear()).slice(-2);
  const prefix = `WATHS/${yy}/${programmeCode}/`;
  const last = await tx.student.findFirst({ where: { matricNo: { startsWith: prefix } }, orderBy: { matricNo: 'desc' }, select: { matricNo: true } });
  const n = last ? Number(last.matricNo.slice(prefix.length)) + 1 : 1;
  return `${prefix}${String(n).padStart(3, '0')}`;
}

/** Enrols an approved applicant. The generated password is returned once and never stored in clear. */
export async function enrolStudent(dto: Record<string, unknown>) {
  const admissionId = String(dto.admissionId ?? '');
  const programmeId = String(dto.programmeId ?? '');
  if (!admissionId || !programmeId) throw new BadRequestError('Choose the applicant and the programme');

  const admission = await prisma.admission.findUnique({ where: { id: admissionId }, include: { student: true } });
  if (!admission) throw new NotFoundError('Application not found');
  if (admission.status !== 'approved') throw new BadRequestError('Only approved applications can be enrolled');
  if (admission.student) throw new ConflictError('This applicant is already enrolled');

  const programme = await prisma.programme.findUnique({ where: { id: programmeId }, include: { levels: { orderBy: { order: 'asc' } } } });
  if (!programme) throw new NotFoundError('Programme not found');
  const level = dto.levelId ? programme.levels.find((l) => l.id === dto.levelId) : programme.levels[0];
  if (!level) throw new BadRequestError('That level does not belong to the programme');

  const password = generatePassword();
  const passwordHash = await bcrypt.hash(password, 10);

  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const student = await prisma.$transaction(async (tx) =>
        tx.student.create({
          data: { admissionId, programmeId, levelId: level.id, passwordHash, matricNo: await nextMatricNo(programme.code, tx) },
          include: studentInclude,
        }),
      );
      return { student, password };
    } catch (e) {
      // Two enrolments at once can pick the same matric number: try again with the next.
      if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === 'P2002' && attempt < 2) continue;
      throw e;
    }
  }
  throw new ConflictError('Could not create a matric number, please try again');
}

export async function updateStudent(id: string, dto: Record<string, unknown>) {
  const existing = await prisma.student.findUnique({ where: { id } });
  if (!existing) throw new NotFoundError('Student not found');
  const data: Prisma.StudentUncheckedUpdateInput = {};

  if (dto.status !== undefined) {
    if (!STATUSES.includes(String(dto.status))) throw new BadRequestError(`Status must be one of: ${STATUSES.join(', ')}`);
    data.status = String(dto.status);
  }
  if (dto.programmeId !== undefined || dto.levelId !== undefined) {
    const programmeId = String(dto.programmeId ?? existing.programmeId);
    const level = await prisma.programmeLevel.findFirst({ where: { programmeId, ...(dto.levelId ? { id: String(dto.levelId) } : { order: 1 }) } });
    if (!level) throw new BadRequestError('That level does not belong to the programme');
    data.programmeId = programmeId;
    data.levelId = level.id;
  }
  return prisma.student.update({ where: { id }, data, include: studentInclude });
}

export async function resetStudentPassword(id: string) {
  const student = await prisma.student.findUnique({ where: { id } });
  if (!student) throw new NotFoundError('Student not found');
  const password = generatePassword();
  await prisma.student.update({ where: { id }, data: { passwordHash: await bcrypt.hash(password, 10) } });
  return { password };
}
