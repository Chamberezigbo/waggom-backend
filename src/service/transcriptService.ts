import crypto from 'node:crypto';
import PDFDocument from 'pdfkit';
import QRCode from 'qrcode';
import { prisma } from '../config/prisma.js';
import { NotFoundError } from '../utils/AppError.js';
import { academicRecord } from './resultsService.js';

const SITE_URL = (process.env.SCHOOL_SITE_URL || 'https://waths.com.ng').replace(/\/$/, '');

interface Snapshot {
  student: { name: string; matricNo: string; programme: string; award: string; level: string; status: string };
  record: Awaited<ReturnType<typeof academicRecord>>;
}

const newCode = () => crypto.randomBytes(9).toString('base64url'); // 12 chars, unguessable

async function buildSnapshot(studentId: string): Promise<Snapshot> {
  const s = await prisma.student.findUnique({
    where: { id: studentId },
    select: {
      matricNo: true,
      status: true,
      admission: { select: { firstname: true, surname: true } },
      programme: { select: { name: true, award: true } },
      level: { select: { name: true } },
    },
  });
  if (!s) throw new NotFoundError('Student not found');
  const { passedCourseIds: _p, ...record } = await academicRecord(studentId);
  return {
    student: {
      name: `${s.admission.firstname} ${s.admission.surname}`,
      matricNo: s.matricNo,
      programme: s.programme.name,
      award: s.programme.award,
      level: s.level.name,
      status: s.status,
    },
    record: record as Snapshot['record'],
  };
}

/** Records the transcript as issued and returns its verification code. */
export async function issue(studentId: string) {
  const snapshot = await buildSnapshot(studentId);
  const row = await prisma.transcriptIssue.create({ data: { code: newCode(), studentId, snapshot: snapshot as object } });
  return { code: row.code, issuedAt: row.issuedAt, snapshot };
}

/** Public: what a scanned QR code shows. Only what the transcript itself says. */
export async function verify(code: string) {
  const row = await prisma.transcriptIssue.findUnique({ where: { code } });
  if (!row) throw new NotFoundError('We could not find a transcript with this code. It may be forged or mistyped.');
  const snap = row.snapshot as unknown as Snapshot;
  return {
    issuedAt: row.issuedAt,
    student: snap.student,
    cgpa: snap.record.cgpa,
    unitsPassed: snap.record.unitsPassed,
    semesters: snap.record.semesters.length,
  };
}

export async function renderPdf(studentId: string): Promise<{ buffer: Buffer; filename: string }> {
  const { code, issuedAt, snapshot } = await issue(studentId);
  const url = `${SITE_URL}/verify/${code}`;
  const qr = await QRCode.toBuffer(url, { margin: 1, width: 220 });

  const doc = new PDFDocument({ size: 'A4', margin: 50, bufferPages: true });
  const chunks: Buffer[] = [];
  doc.on('data', (c: Buffer) => chunks.push(c));
  const done = new Promise<Buffer>((resolve) => doc.on('end', () => resolve(Buffer.concat(chunks))));

  const navy = '#0B2545';
  const left = 50;
  const width = doc.page.width - 100;

  doc.fillColor(navy).font('Helvetica-Bold').fontSize(18).text('WAGGOM THEOLOGICAL SEMINARY', { align: 'center' });
  doc.font('Helvetica').fontSize(10).fillColor('#555').text('Aba, Abia State · Affiliated to the University of Calabar', { align: 'center' });
  doc.moveDown(0.8).font('Helvetica-Bold').fontSize(14).fillColor(navy).text('ACADEMIC TRANSCRIPT', { align: 'center' });
  doc.moveDown(0.8);

  const s = snapshot.student;
  const infoTop = doc.y;
  doc.font('Helvetica').fontSize(10).fillColor('#000');
  const info: [string, string][] = [
    ['Name', s.name],
    ['Matric number', s.matricNo],
    ['Programme', `${s.programme} (${s.award})`],
    ['Current level', s.level],
    ['Status', s.status.charAt(0).toUpperCase() + s.status.slice(1)],
    ['Issued', issuedAt.toISOString().slice(0, 10)],
  ];
  for (const [k, v] of info) {
    doc.font('Helvetica-Bold').text(`${k}: `, left, doc.y, { continued: true, width: width - 130 }).font('Helvetica').text(v);
  }
  doc.image(qr, doc.page.width - 50 - 100, infoTop, { width: 100 });
  doc.fontSize(7).fillColor('#555').text('Scan to verify', doc.page.width - 150, infoTop + 102, { width: 100, align: 'center' });
  doc.y = Math.max(doc.y, infoTop + 120);
  doc.moveDown(0.5);

  const cols = { code: left, title: left + 70, units: left + 300, score: left + 350, grade: left + 400, pts: left + 445 };
  const row = (y: number, v: string[], bold = false) => {
    const vals = v as [string, string, string, string, string, string];
    doc.font(bold ? 'Helvetica-Bold' : 'Helvetica').fontSize(9).fillColor('#000');
    doc.text(vals[0], cols.code, y, { width: 65 });
    doc.text(vals[1], cols.title, y, { width: 225, lineBreak: false, ellipsis: true });
    doc.text(vals[2], cols.units, y, { width: 40, align: 'center' });
    doc.text(vals[3], cols.score, y, { width: 40, align: 'center' });
    doc.text(vals[4], cols.grade, y, { width: 40, align: 'center' });
    doc.text(vals[5], cols.pts, y, { width: 50, align: 'center' });
  };

  if (snapshot.record.semesters.length === 0) {
    doc.font('Helvetica-Oblique').fontSize(10).text('No approved results are on record yet.');
  }
  for (const sem of snapshot.record.semesters) {
    if (doc.y > doc.page.height - 140) doc.addPage();
    doc.moveDown(0.6).font('Helvetica-Bold').fontSize(11).fillColor(navy).text(`${sem.session} · ${sem.semester}`, left, doc.y);
    doc.moveDown(0.3);
    row(doc.y, ['Code', 'Course', 'Units', 'Score', 'Grade', 'Points'], true);
    doc.moveTo(left, doc.y + 2).lineTo(left + width, doc.y + 2).strokeColor('#999').stroke();
    doc.y += 6;
    for (const c of sem.courses) {
      if (doc.y > doc.page.height - 90) doc.addPage();
      row(doc.y, [c.code, c.title, String(c.units), String(c.total), c.grade, String(c.points)]);
      doc.y += 14;
    }
    doc.font('Helvetica-Bold').fontSize(9).fillColor('#000').text(`Units: ${sem.units}    GPA: ${sem.gpa.toFixed(2)}`, left, doc.y + 2, { width, align: 'right' });
    doc.moveDown(0.4);
  }

  if (doc.y > doc.page.height - 150) doc.addPage();
  doc.moveDown(0.8).moveTo(left, doc.y).lineTo(left + width, doc.y).strokeColor(navy).stroke();
  doc.moveDown(0.4).font('Helvetica-Bold').fontSize(11).fillColor(navy).text(`Cumulative GPA (CGPA): ${snapshot.record.cgpa.toFixed(2)}`, left, doc.y);
  doc.font('Helvetica').fontSize(9).fillColor('#000').text(`Units passed: ${snapshot.record.unitsPassed} of ${snapshot.record.unitsAttempted} attempted`);
  if (snapshot.record.carryover.length > 0) {
    doc.text(`Outstanding (carryover): ${snapshot.record.carryover.map((c) => c.code).join(', ')}`);
  }
  doc.moveDown(1).fontSize(7.5).fillColor('#555').text(`Verification code ${code}. To confirm this transcript is genuine, scan the QR code or visit ${url}`, left, doc.y, { width });

  doc.end();
  const buffer = await done;
  return { buffer, filename: `transcript-${s.matricNo.replace(/\//g, '-')}.pdf` };
}

/** Public list of programmes for the website. */
export async function publicProgrammes() {
  const list = await prisma.programme.findMany({
    where: { active: true },
    orderBy: [{ durationMonths: 'asc' }, { name: 'asc' }],
    select: {
      code: true,
      name: true,
      award: true,
      durationMonths: true,
      description: true,
      levels: { orderBy: { order: 'asc' }, select: { name: true } },
    },
  });
  return list;
}
