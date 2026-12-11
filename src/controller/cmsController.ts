import type { Request, Response, NextFunction } from 'express';
import { getPublicLayout, getPublicPage } from '../service/cmsService.js';

export const getPublicPageController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await getPublicPage(req.params.page as string);
    res.json({ success: true, data });
  } catch (err) { next(err); }
};

export const getPublicLayoutController = async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await getPublicLayout();
    res.json({ success: true, data });
  } catch (err) { next(err); }
};
