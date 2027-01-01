import express from 'express';
import type { Request, Response, NextFunction } from 'express';
import { listPublishedNews, getPublishedNews } from '../service/admin/newsService.js';

const router = express.Router();

/**
 * @swagger
 * /news:
 *   get:
 *     summary: Published news (public)
 *     tags: [News]
 *     parameters:
 *       - in: query
 *         name: category
 *         schema: { type: string }
 *         description: Only news with this category
 *       - in: query
 *         name: site
 *         description: Which website. Defaults to church.
 *         schema: { type: string, enum: [church, school], default: church }
 *     responses:
 *       200:
 *         description: Published news, newest first
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success: { type: boolean }
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       id: { type: string }
 *                       title: { type: string }
 *                       summary: { type: string, nullable: true }
 *                       category: { type: string, nullable: true }
 *                       body: { type: string }
 *                       imageUrl: { type: string, nullable: true }
 *                       createdAt: { type: string, format: date-time }
 */
router.get('/', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const category = typeof req.query.category === 'string' && req.query.category ? req.query.category : undefined;
    res.json({ success: true, data: await listPublishedNews(category, req.query.site) });
  } catch (err) { next(err); }
});

/**
 * @swagger
 * /news/{id}:
 *   get:
 *     summary: One published news post (public)
 *     tags: [News]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *       - in: query
 *         name: site
 *         description: Which website. Defaults to church.
 *         schema: { type: string, enum: [church, school], default: church }
 *     responses:
 *       200:
 *         description: The news post
 *       404:
 *         description: Not found or not published
 */
router.get('/:id', async (req: Request, res: Response, next: NextFunction) => {
  try {
    res.json({ success: true, data: await getPublishedNews(req.params.id as string, req.query.site) });
  } catch (err) { next(err); }
});

export default router;
