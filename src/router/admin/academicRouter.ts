import { sendPdf } from '../../controller/transcriptController.js';
import express from 'express';
import { requireAdmin } from '../../middleware/auth.js';
import { gradingScales, courses, programmes, sessions, lecturers, offerings, studentsAdmin, resultsAdmin } from '../../controller/admin/academicAdminController.js';

const router = express.Router();
// Every route here is for logged-in admins.
router.use(requireAdmin);

/**
 * @swagger
 * /admin/academics/awards:
 *   get:
 *     summary: List award types
 *     tags: [Academics Admin]
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: OK
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Not found
 *       409:
 *         description: Already exists or still in use
 */
router.get('/awards', programmes.awards);

/**
 * @swagger
 * /admin/academics/grading-scales:
 *   get:
 *     summary: List grading scales
 *     tags: [Academics Admin]
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: OK
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Not found
 *       409:
 *         description: Already exists or still in use
 */
router.get('/grading-scales', gradingScales.list);

/**
 * @swagger
 * /admin/academics/grading-scales:
 *   post:
 *     summary: Create a grading scale (bands: min, letter, points, remark)
 *     tags: [Academics Admin]
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: OK
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Not found
 *       409:
 *         description: Already exists or still in use
 */
router.post('/grading-scales', gradingScales.create);

/**
 * @swagger
 * /admin/academics/grading-scales/{id}:
 *   put:
 *     summary: Update a grading scale
 *     tags: [Academics Admin]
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
 *       404:
 *         description: Not found
 *       409:
 *         description: Already exists or still in use
 */
router.put('/grading-scales/:id', gradingScales.update);

/**
 * @swagger
 * /admin/academics/grading-scales/{id}:
 *   delete:
 *     summary: Delete a grading scale
 *     tags: [Academics Admin]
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
 *       404:
 *         description: Not found
 *       409:
 *         description: Already exists or still in use
 */
router.delete('/grading-scales/:id', gradingScales.remove);

/**
 * @swagger
 * /admin/academics/courses:
 *   get:
 *     summary: List catalogue courses
 *     tags: [Academics Admin]
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: OK
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Not found
 *       409:
 *         description: Already exists or still in use
 */
router.get('/courses', courses.list);

/**
 * @swagger
 * /admin/academics/courses:
 *   post:
 *     summary: Create a course (code, title, creditUnits, prerequisiteIds)
 *     tags: [Academics Admin]
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: OK
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Not found
 *       409:
 *         description: Already exists or still in use
 */
router.post('/courses', courses.create);

/**
 * @swagger
 * /admin/academics/courses/{id}:
 *   put:
 *     summary: Update a course
 *     tags: [Academics Admin]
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
 *       404:
 *         description: Not found
 *       409:
 *         description: Already exists or still in use
 */
router.put('/courses/:id', courses.update);

/**
 * @swagger
 * /admin/academics/courses/{id}:
 *   delete:
 *     summary: Delete a course
 *     tags: [Academics Admin]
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
 *       404:
 *         description: Not found
 *       409:
 *         description: Already exists or still in use
 */
router.delete('/courses/:id', courses.remove);

/**
 * @swagger
 * /admin/academics/programmes:
 *   get:
 *     summary: List programmes
 *     tags: [Academics Admin]
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: OK
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Not found
 *       409:
 *         description: Already exists or still in use
 */
router.get('/programmes', programmes.list);

/**
 * @swagger
 * /admin/academics/programmes:
 *   post:
 *     summary: Create a programme (levels are created from the duration)
 *     tags: [Academics Admin]
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: OK
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Not found
 *       409:
 *         description: Already exists or still in use
 */
router.post('/programmes', programmes.create);

/**
 * @swagger
 * /admin/academics/programmes/{id}:
 *   get:
 *     summary: Get a programme with levels and curriculum
 *     tags: [Academics Admin]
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
 *       404:
 *         description: Not found
 *       409:
 *         description: Already exists or still in use
 */
router.get('/programmes/:id', programmes.get);

/**
 * @swagger
 * /admin/academics/programmes/{id}:
 *   put:
 *     summary: Update a programme (grading scale, assessment weights)
 *     tags: [Academics Admin]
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
 *       404:
 *         description: Not found
 *       409:
 *         description: Already exists or still in use
 */
router.put('/programmes/:id', programmes.update);

/**
 * @swagger
 * /admin/academics/programmes/{id}:
 *   delete:
 *     summary: Delete a programme
 *     tags: [Academics Admin]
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
 *       404:
 *         description: Not found
 *       409:
 *         description: Already exists or still in use
 */
router.delete('/programmes/:id', programmes.remove);

/**
 * @swagger
 * /admin/academics/programmes/{id}/structure:
 *   put:
 *     summary: Replace the levels, semesters and courses of a programme
 *     tags: [Academics Admin]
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
 *       404:
 *         description: Not found
 *       409:
 *         description: Already exists or still in use
 */
router.put('/programmes/:id/structure', programmes.saveStructure);

/**
 * @swagger
 * /admin/academics/sessions:
 *   get:
 *     summary: List academic sessions with semesters
 *     tags: [Academics Admin]
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: OK
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Not found
 *       409:
 *         description: Already exists or still in use
 */
router.get('/sessions', sessions.list);

/**
 * @swagger
 * /admin/academics/sessions:
 *   post:
 *     summary: Create a session with its semesters
 *     tags: [Academics Admin]
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: OK
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Not found
 *       409:
 *         description: Already exists or still in use
 */
router.post('/sessions', sessions.create);

/**
 * @swagger
 * /admin/academics/sessions/{id}:
 *   put:
 *     summary: Update a session
 *     tags: [Academics Admin]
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
 *       404:
 *         description: Not found
 *       409:
 *         description: Already exists or still in use
 */
router.put('/sessions/:id', sessions.update);

/**
 * @swagger
 * /admin/academics/sessions/{id}:
 *   delete:
 *     summary: Delete a session
 *     tags: [Academics Admin]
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
 *       404:
 *         description: Not found
 *       409:
 *         description: Already exists or still in use
 */
router.delete('/sessions/:id', sessions.remove);

/**
 * @swagger
 * /admin/academics/semesters/{id}:
 *   put:
 *     summary: Update a semester name or dates
 *     tags: [Academics Admin]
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
 *       404:
 *         description: Not found
 *       409:
 *         description: Already exists or still in use
 */
router.put('/semesters/:id', sessions.updateSemester);

/**
 * @swagger
 * /admin/academics/semesters/{id}/current:
 *   post:
 *     summary: Make this the current semester
 *     tags: [Academics Admin]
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
 *       404:
 *         description: Not found
 *       409:
 *         description: Already exists or still in use
 */
router.post('/semesters/:id/current', sessions.setCurrent);

/**
 * @swagger
 * /admin/academics/semesters/{id}/offerings:
 *   get:
 *     summary: List the courses offered in a semester
 *     tags: [Academics Admin]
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
 *       404:
 *         description: Not found
 *       409:
 *         description: Already exists or still in use
 */
router.get('/semesters/:id/offerings', offerings.list);

/**
 * @swagger
 * /admin/academics/semesters/{id}/offerings:
 *   post:
 *     summary: Add a course offering to a semester
 *     tags: [Academics Admin]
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
 *       404:
 *         description: Not found
 *       409:
 *         description: Already exists or still in use
 */
router.post('/semesters/:id/offerings', offerings.add);

/**
 * @swagger
 * /admin/academics/semesters/{id}/generate-offerings:
 *   post:
 *     summary: Create offerings from the programme curricula
 *     tags: [Academics Admin]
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
 *       404:
 *         description: Not found
 *       409:
 *         description: Already exists or still in use
 */
router.post('/semesters/:id/generate-offerings', offerings.generate);

/**
 * @swagger
 * /admin/academics/offerings/{id}:
 *   put:
 *     summary: Assign or remove the lecturer of an offering
 *     tags: [Academics Admin]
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
 *       404:
 *         description: Not found
 *       409:
 *         description: Already exists or still in use
 */
router.put('/offerings/:id', offerings.assign);

/**
 * @swagger
 * /admin/academics/offerings/{id}:
 *   delete:
 *     summary: Remove a course offering
 *     tags: [Academics Admin]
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
 *       404:
 *         description: Not found
 *       409:
 *         description: Already exists or still in use
 */
router.delete('/offerings/:id', offerings.remove);

/**
 * @swagger
 * /admin/academics/lecturers:
 *   get:
 *     summary: List lecturers
 *     tags: [Academics Admin]
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: OK
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Not found
 *       409:
 *         description: Already exists or still in use
 */
router.get('/lecturers', lecturers.list);

/**
 * @swagger
 * /admin/academics/lecturers:
 *   post:
 *     summary: Create a lecturer with a first password
 *     tags: [Academics Admin]
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: OK
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Not found
 *       409:
 *         description: Already exists or still in use
 */
router.post('/lecturers', lecturers.create);

/**
 * @swagger
 * /admin/academics/lecturers/{id}:
 *   put:
 *     summary: Update a lecturer (send password to reset it)
 *     tags: [Academics Admin]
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
 *       404:
 *         description: Not found
 *       409:
 *         description: Already exists or still in use
 */
router.put('/lecturers/:id', lecturers.update);

/**
 * @swagger
 * /admin/academics/lecturers/{id}:
 *   delete:
 *     summary: Delete a lecturer
 *     tags: [Academics Admin]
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
 *       404:
 *         description: Not found
 *       409:
 *         description: Already exists or still in use
 */
router.delete('/lecturers/:id', lecturers.remove);

/**
 * @swagger
 * /admin/academics/students:
 *   get:
 *     summary: List students (query: programmeId, status, search)
 *     tags: [Academics Admin]
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: OK
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Not found
 *       409:
 *         description: Conflict
 */
router.get('/students', studentsAdmin.list);

/**
 * @swagger
 * /admin/academics/applicants:
 *   get:
 *     summary: Approved applicants not yet enrolled, with suggested programmes
 *     tags: [Academics Admin]
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: OK
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Not found
 *       409:
 *         description: Conflict
 */
router.get('/applicants', studentsAdmin.applicants);

/**
 * @swagger
 * /admin/academics/students:
 *   post:
 *     summary: Enrol an approved applicant (admissionId, programmeId, levelId). Returns the generated password once
 *     tags: [Academics Admin]
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: OK
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Not found
 *       409:
 *         description: Conflict
 */
router.post('/students', studentsAdmin.enrol);

/**
 * @swagger
 * /admin/academics/students/{id}:
 *   put:
 *     summary: Change a student programme, level or status
 *     tags: [Academics Admin]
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
 *       404:
 *         description: Not found
 *       409:
 *         description: Conflict
 */
router.put('/students/:id', studentsAdmin.update);

/**
 * @swagger
 * /admin/academics/students/{id}/reset-password:
 *   post:
 *     summary: Generate a new password for a student (returned once)
 *     tags: [Academics Admin]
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
 *       404:
 *         description: Not found
 *       409:
 *         description: Conflict
 */
router.post('/students/:id/reset-password', studentsAdmin.resetPassword);

/**
 * @swagger
 * /admin/academics/results:
 *   get:
 *     summary: Courses with results waiting for approval (?all=true includes approved)
 *     tags: [Academics Admin]
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: OK
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Not found
 */
router.get('/results', resultsAdmin.list);

/**
 * @swagger
 * /admin/academics/offerings/{id}/results:
 *   get:
 *     summary: The score sheet of a course
 *     tags: [Academics Admin]
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: OK
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Not found
 */
router.get('/offerings/:id/results', resultsAdmin.sheet);

/**
 * @swagger
 * /admin/academics/offerings/{id}/results/approve:
 *   post:
 *     summary: Approve every submitted result of a course so students can see them
 *     tags: [Academics Admin]
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: OK
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Not found
 */
router.post('/offerings/:id/results/approve', resultsAdmin.approve);

/**
 * @swagger
 * /admin/academics/offerings/{id}/results/return:
 *   post:
 *     summary: Send submitted results back to the lecturer (body: note)
 *     tags: [Academics Admin]
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: OK
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Not found
 */
router.post('/offerings/:id/results/return', resultsAdmin.returnBack);

/**
 * @swagger
 * /admin/academics/students/{id}/transcript:
 *   get:
 *     summary: Issue and download a student's transcript as a PDF with a verification QR
 *     tags: [Academics Admin]
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: PDF file
 *       404:
 *         description: Student not found
 */
router.get('/students/:id/transcript', sendPdf((req) => String(req.params.id)));

export default router;
