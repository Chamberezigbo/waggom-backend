import express from 'express';
import { getPublicLayoutController, getPublicPageController } from '../controller/cmsController.js';

const router = express.Router();

/**
 * @swagger
 * /cms/layout:
 *   get:
 *     summary: Church website header, footer, SEO and navigation state
 *     description: >
 *       Returns the enabled layout sections (header, footer, seo) keyed by name,
 *       plus `nav` (the on/off state of every section that has a nav anchor) and
 *       `pages` (whether each page has at least one enabled section).
 *     tags: [Church CMS]
 *     responses:
 *       200:
 *         description: Layout content
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success: { type: boolean }
 *                 data:
 *                   type: object
 *                   properties:
 *                     header: { type: object }
 *                     footer: { type: object }
 *                     seo: { type: object }
 *                     nav:
 *                       type: array
 *                       items:
 *                         type: object
 *                         properties:
 *                           key: { type: string }
 *                           page: { type: string }
 *                           anchor: { type: string }
 *                           enabled: { type: boolean }
 *                     pages:
 *                       type: object
 *                       additionalProperties: { type: boolean }
 */
router.get('/layout', getPublicLayoutController);

/**
 * @swagger
 * /cms/pages/{page}:
 *   get:
 *     summary: Enabled sections of a church website page, in display order
 *     tags: [Church CMS]
 *     parameters:
 *       - in: path
 *         name: page
 *         required: true
 *         schema:
 *           type: string
 *           enum: [home, about, more, news, events]
 *     responses:
 *       200:
 *         description: Page sections
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success: { type: boolean }
 *                 data:
 *                   type: object
 *                   properties:
 *                     page: { type: string }
 *                     sections:
 *                       type: array
 *                       items:
 *                         type: object
 *                         properties:
 *                           key: { type: string, example: home.hero }
 *                           order: { type: integer }
 *                           anchor: { type: string, nullable: true }
 *                           content: { type: object, description: Shape defined by the section schema }
 *       404:
 *         description: Unknown page
 */
router.get('/pages/:page', getPublicPageController);

export default router;
