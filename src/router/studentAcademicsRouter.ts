import { sendPdf } from '../controller/transcriptController.js';
import express from 'express';
import { requireStudent } from '../middleware/auth.js';
import { studentAcademics as c } from '../controller/Student/studentAcademicsController.js';

const router = express.Router();
router.use(requireStudent);

/**
 * @swagger
 * /students/academics/profile:
 *   get:
 *     summary: My profile, programme, level and the current semester
 *     tags: [Student Academics]
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: OK
 *       400:
 *         description: Not allowed
 *       401:
 *         description: Not logged in
 *       404:
 *         description: Not found
 */
router.get('/profile', c.profile);

/**
 * @swagger
 * /students/academics/registration:
 *   get:
 *     summary: Courses open for my registration this semester
 *     tags: [Student Academics]
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: OK
 *       400:
 *         description: Not allowed
 *       401:
 *         description: Not logged in
 *       404:
 *         description: Not found
 */
router.get('/registration', c.registration);

/**
 * @swagger
 * /students/academics/registration:
 *   post:
 *     summary: Register for a course (offeringId)
 *     tags: [Student Academics]
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: OK
 *       400:
 *         description: Not allowed
 *       401:
 *         description: Not logged in
 *       404:
 *         description: Not found
 */
router.post('/registration', c.register);

/**
 * @swagger
 * /students/academics/registration/core:
 *   post:
 *     summary: Register for all core courses of this semester
 *     tags: [Student Academics]
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: OK
 *       400:
 *         description: Not allowed
 *       401:
 *         description: Not logged in
 *       404:
 *         description: Not found
 */
router.post('/registration/core', c.registerAllCore);

/**
 * @swagger
 * /students/academics/registration/{id}:
 *   delete:
 *     summary: Drop an elective course (id is the offering id)
 *     tags: [Student Academics]
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: OK
 *       400:
 *         description: Not allowed
 *       401:
 *         description: Not logged in
 *       404:
 *         description: Not found
 */
router.delete('/registration/:id', c.drop);

/**
 * @swagger
 * /students/academics/courses:
 *   get:
 *     summary: Courses I have registered for
 *     tags: [Student Academics]
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: OK
 *       400:
 *         description: Not allowed
 *       401:
 *         description: Not logged in
 *       404:
 *         description: Not found
 */
router.get('/courses', c.myCourses);

/**
 * @swagger
 * /students/academics/courses/{id}:
 *   get:
 *     summary: One registered course with outline and materials (id is the offering id)
 *     tags: [Student Academics]
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: OK
 *       400:
 *         description: Not allowed
 *       401:
 *         description: Not logged in
 *       404:
 *         description: Not found
 */
router.get('/courses/:id', c.myCourse);

/**
 * @swagger
 * /students/academics/results:
 *   get:
 *     summary: My approved results by semester, with GPA, CGPA and carryovers
 *     tags: [Student Academics]
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: Academic record
 *       401:
 *         description: Not logged in
 */
router.get('/results', c.results);

/**
 * @swagger
 * /students/academics/transcript:
 *   get:
 *     summary: Download my transcript (PDF with verification QR)
 *     tags: [Student Academics]
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: PDF file
 */
router.get('/transcript', sendPdf((req) => (req as unknown as { student: { id: string } }).student.id));

export default router;
