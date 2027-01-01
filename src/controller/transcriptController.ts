import type { Request, Response, NextFunction } from 'express';
import * as transcripts from '../service/transcriptService.js';

const wrap = (fn: (req: Request, res: Response) => Promise<void>) => (req: Request, res: Response, next: NextFunction) => {
  fn(req, res).catch(next);
};

export const sendPdf = (studentId: (req: Request) => string) =>
  wrap(async (req, res) => {
    const { buffer, filename } = await transcripts.renderPdf(studentId(req));
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
    res.send(buffer);
  });

export const verifyController = wrap(async (req, res) => {
  res.json({ success: true, data: await transcripts.verify(String(req.params.code)) });
});

export const programmesController = wrap(async (_req, res) => {
  res.json({ success: true, data: await transcripts.publicProgrammes() });
});
