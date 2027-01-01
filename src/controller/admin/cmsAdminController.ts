import type { Request, Response, NextFunction } from 'express';
import {
  getSchemas,
  listSections,
  getSection,
  updateSection,
  resetSection,
  reorderSections,
  parseSite,
} from '../../service/cmsService.js';
import { createMedia, listMedia, deleteMedia } from '../../service/admin/mediaService.js';

export const getSchemasController = (req: Request, res: Response, next: NextFunction) => {
  try {
    res.json({ success: true, data: getSchemas(parseSite(req.query.site)) });
  } catch (err) { next(err); }
};

export const listSectionsController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const page = typeof req.query.page === 'string' ? req.query.page : undefined;
    res.json({ success: true, data: await listSections(page, parseSite(req.query.site)) });
  } catch (err) { next(err); }
};

export const getSectionController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    res.json({ success: true, data: await getSection(req.params.key as string) });
  } catch (err) { next(err); }
};

export const updateSectionController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { content, enabled } = req.body ?? {};
    res.json({ success: true, data: await updateSection(req.params.key as string, { content, enabled }) });
  } catch (err) { next(err); }
};

export const resetSectionController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    res.json({ success: true, data: await resetSection(req.params.key as string) });
  } catch (err) { next(err); }
};

export const reorderSectionsController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { page, keys } = req.body ?? {};
    res.json({ success: true, data: await reorderSections(page, keys, parseSite(req.query.site)) });
  } catch (err) { next(err); }
};

export const uploadMediaController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await createMedia(req.file, typeof req.body?.alt === 'string' ? req.body.alt : undefined);
    res.status(201).json({ success: true, data });
  } catch (err) { next(err); }
};

export const listMediaController = async (_req: Request, res: Response, next: NextFunction) => {
  try {
    res.json({ success: true, data: await listMedia() });
  } catch (err) { next(err); }
};

export const deleteMediaController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    res.json({ success: true, data: await deleteMedia(req.params.id as string) });
  } catch (err) { next(err); }
};
