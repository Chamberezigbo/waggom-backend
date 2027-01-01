import type { Request, Response, NextFunction } from 'express';
import { getPublicLayout, getPublicPage, parseSite } from '../service/cmsService.js';

export const getPublicPageController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await getPublicPage(req.params.page as string, parseSite(req.query.site));
    res.json({ success: true, data });
  } catch (err) { next(err); }
};

export const getPublicLayoutController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await getPublicLayout(parseSite(req.query.site));
    res.json({ success: true, data });
  } catch (err) { next(err); }
};
