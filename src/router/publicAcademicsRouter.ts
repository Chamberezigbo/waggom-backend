import express from 'express';
import { rateLimit } from 'express-rate-limit';
import { programmesController, verifyController } from '../controller/transcriptController.js';

const router = express.Router();

// Codes are unguessable, but there is no reason to let anyone hammer the lookup.
const verifyLimit = rateLimit({ windowMs: 60_000, limit: 30, standardHeaders: true, legacyHeaders: false });

/**
 * @swagger
 * /academics/programmes:
 *   get:
 *     summary: Active programmes for the school website
 *     tags: [Public Academics]
 *     responses:
 *       200:
 *         description: Programmes with award, duration and level names
 */
router.get('/programmes', programmesController);

/**
 * @swagger
 * /academics/verify/{code}:
 *   get:
 *     summary: Confirm a transcript is genuine (the code is in its QR)
 *     tags: [Public Academics]
 *     parameters:
 *       - in: path
 *         name: code
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Student name, matric number, programme, CGPA and issue date
 *       404:
 *         description: No such transcript
 */
router.get('/verify/:code', verifyLimit, verifyController);

export default router;
