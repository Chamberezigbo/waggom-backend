import express from 'express';
import { requireLecturer } from '../../middleware/auth.js';
import { lecturerController as c } from '../../controller/lecturer/lecturerController.js';

const router = express.Router();

/**
 * @swagger
 * /lecturer/login:
 *   post:
 *     summary: Lecturer login (email and password set by the admin)
 *     tags: [Lecturer]
 *     responses:
 *       200:
 *         description: OK
 *       400:
 *         description: Invalid input
 *       401:
 *         description: Not logged in, or wrong credentials
 *       404:
 *         description: Not found (or not your course)
 */
router.post('/login', c.login);

/**
 * @swagger
 * /lecturer/me:
 *   get:
 *     summary: The logged-in lecturer
 *     tags: [Lecturer]
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: OK
 *       400:
 *         description: Invalid input
 *       401:
 *         description: Not logged in, or wrong credentials
 *       404:
 *         description: Not found (or not your course)
 */
router.get('/me', requireLecturer, c.me);

/**
 * @swagger
 * /lecturer/password:
 *   put:
 *     summary: Change own password (currentPassword, newPassword)
 *     tags: [Lecturer]
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: OK
 *       400:
 *         description: Invalid input
 *       401:
 *         description: Not logged in, or wrong credentials
 *       404:
 *         description: Not found (or not your course)
 */
router.put('/password', requireLecturer, c.changePassword);

/**
 * @swagger
 * /lecturer/offerings:
 *   get:
 *     summary: Courses assigned to the lecturer, current semester first
 *     tags: [Lecturer]
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: OK
 *       400:
 *         description: Invalid input
 *       401:
 *         description: Not logged in, or wrong credentials
 *       404:
 *         description: Not found (or not your course)
 */
router.get('/offerings', requireLecturer, c.listOfferings);

/**
 * @swagger
 * /lecturer/offerings/{id}:
 *   get:
 *     summary: One assigned course with outline weeks and materials
 *     tags: [Lecturer]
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
 *         description: Invalid input
 *       401:
 *         description: Not logged in, or wrong credentials
 *       404:
 *         description: Not found (or not your course)
 */
router.get('/offerings/:id', requireLecturer, c.getOffering);

/**
 * @swagger
 * /lecturer/offerings/{id}/outline:
 *   put:
 *     summary: Save the overview and replace the weekly topics
 *     tags: [Lecturer]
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
 *         description: Invalid input
 *       401:
 *         description: Not logged in, or wrong credentials
 *       404:
 *         description: Not found (or not your course)
 */
router.put('/offerings/:id/outline', requireLecturer, c.saveOutline);

/**
 * @swagger
 * /lecturer/offerings/{id}/materials:
 *   post:
 *     summary: Share a link with the course (title, url, kind, weekNumber)
 *     tags: [Lecturer]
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
 *         description: Invalid input
 *       401:
 *         description: Not logged in, or wrong credentials
 *       404:
 *         description: Not found (or not your course)
 */
router.post('/offerings/:id/materials', requireLecturer, c.addMaterial);

/**
 * @swagger
 * /lecturer/materials/{id}:
 *   put:
 *     summary: Edit a shared link
 *     tags: [Lecturer]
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
 *         description: Invalid input
 *       401:
 *         description: Not logged in, or wrong credentials
 *       404:
 *         description: Not found (or not your course)
 */
router.put('/materials/:id', requireLecturer, c.updateMaterial);

/**
 * @swagger
 * /lecturer/materials/{id}:
 *   delete:
 *     summary: Remove a shared link
 *     tags: [Lecturer]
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
 *         description: Invalid input
 *       401:
 *         description: Not logged in, or wrong credentials
 *       404:
 *         description: Not found (or not your course)
 */
router.delete('/materials/:id', requireLecturer, c.deleteMaterial);

/**
 * @swagger
 * /lecturer/offerings/{id}/students:
 *   get:
 *     summary: Students registered for the course
 *     tags: [Lecturer]
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Class list
 *       404:
 *         description: Not found (or not your course)
 */
router.get('/offerings/:id/students', requireLecturer, c.classList);

/**
 * @swagger
 * /lecturer/offerings/{id}/results:
 *   get:
 *     summary: Score sheet grouped by programme (each with its own assessment parts)
 *     tags: [Lecturer]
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
 *         description: Invalid scores or incomplete sheet
 *       404:
 *         description: Not found (or not your course)
 */
router.get('/offerings/:id/results', requireLecturer, c.sheet);

/**
 * @swagger
 * /lecturer/offerings/{id}/results:
 *   put:
 *     summary: Save scores as drafts (entries: registrationId and scores by part)
 *     tags: [Lecturer]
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
 *         description: Invalid scores or incomplete sheet
 *       404:
 *         description: Not found (or not your course)
 */
router.put('/offerings/:id/results', requireLecturer, c.saveScores);

/**
 * @swagger
 * /lecturer/offerings/{id}/results/submit:
 *   post:
 *     summary: Submit the completed sheet to the administrator for approval
 *     tags: [Lecturer]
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
 *         description: Invalid scores or incomplete sheet
 *       404:
 *         description: Not found (or not your course)
 */
router.post('/offerings/:id/results/submit', requireLecturer, c.submitScores);

export default router;
