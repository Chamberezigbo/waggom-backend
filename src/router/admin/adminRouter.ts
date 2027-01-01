import express from 'express';
import { adminController } from '../../controller/admin/adminAuth.js';

import {
    createNewsController,
    listNewsController,
    getNewsController,
    updateNewsController,
    deleteNewsController
} from '../../controller/admin/newsController.js';

import {
    createEventController,
    listEventsController,
    getEventController,
    updateEventController,
    deleteEventController
} from '../../controller/admin/eventController.js';

import {
    listTestimoniesController,
    getTestimonyController,
    approveTestimonyController,
    deleteTestimonyController
} from '../../controller/admin/testimonyAdminController.js';

import {
    listAdmissionsController,
    getAdmissionController,
    approveAdmissionController,
    rejectAdmissionController,
    deleteAdmissionController
} from '../../controller/admin/admissionAdminController.js';

import {
    getSchemasController,
    listSectionsController,
    getSectionController,
    updateSectionController,
    resetSectionController,
    reorderSectionsController,
    uploadMediaController,
    listMediaController,
    deleteMediaController
} from '../../controller/admin/cmsAdminController.js';

import { requireAdmin } from '../../middleware/auth.js';
import { imageUpload } from '../../utils/upload.js';

const router = express.Router();

/**
 * @swagger
 * /admin/login:
 *   post:
 *     summary: Admin login
 *     description: Authenticates an admin user.
 *     tags: [Admin]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               username:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: Login successful
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 token:
 *                   type: string
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Internal server error
 */
router.post('/login', adminController);

// News management routes
/**
 * @swagger
 * /admin/news:
 *   post:
 *     summary: Create news
 *     description: Creates a new news item for the website named by `site`.
 *     tags: [News]
 *     parameters:
 *       - in: query
 *         name: site
 *         description: Which website the news belongs to. Defaults to church.
 *         schema: { type: string, enum: [church, school], default: church }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               summary:
 *                 type: string
 *               category:
 *                 type: string
 *               body:
 *                 type: string
 *               imageUrl:
 *                 type: string
 *                 description: Path of an image uploaded via POST /admin/media
 *               published:
 *                 type: boolean
 *                 description: Unpublished news is hidden from the public GET /news
 *     responses:
 *       201:
 *         description: News created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                 newsId:
 *                   type: string
 *       400:
 *         description: Bad request
 *       500:
 *         description: Internal server error
 */
router.post('/news', requireAdmin, createNewsController);

/**
 * @swagger
 * /admin/news:
 *   get:
 *     summary: List news
 *     description: Retrieves the news items of the website named by `site` (plus older items shared by both).
 *     tags: [News]
 *     parameters:
 *       - in: query
 *         name: site
 *         description: Which website the news belongs to. Defaults to church.
 *         schema: { type: string, enum: [church, school], default: church }
 *     responses:
 *       200:
 *         description: A list of news items retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: string
 *                   title:
 *                     type: string
 *                   content:
 *                     type: string
 *       404:
 *         description: No news found
 *       500:
 *         description: Internal server error
 */
router.get('/news', requireAdmin, listNewsController);

/**
 * @swagger
 * /admin/news/{id}:
 *   get:
 *     summary: Get news by ID
 *     description: Retrieves a specific news item by ID.
 *     tags: [News]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: The ID of the news item
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: News item retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: string
 *                 title:
 *                   type: string
 *                 content:
 *                   type: string
 *       404:
 *         description: News not found
 *       500:
 *         description: Internal server error
 */
router.get('/news/:id', requireAdmin, getNewsController);

/**
 * @swagger
 * /admin/news/{id}:
 *   put:
 *     summary: Update news
 *     description: Updates an existing news item.
 *     tags: [News]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: The ID of the news item
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               summary:
 *                 type: string
 *               category:
 *                 type: string
 *               body:
 *                 type: string
 *               imageUrl:
 *                 type: string
 *                 description: Path of an image uploaded via POST /admin/media
 *               published:
 *                 type: boolean
 *                 description: Unpublished news is hidden from the public GET /news
 *     responses:
 *       200:
 *         description: News updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *       400:
 *         description: Bad request
 *       404:
 *         description: News not found
 *       500:
 *         description: Internal server error
 */
router.put('/news/:id', requireAdmin, updateNewsController);

/**
 * @swagger
 * /admin/news/{id}:
 *   delete:
 *     summary: Delete news
 *     description: Deletes a news item by ID.
 *     tags: [News]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: The ID of the news item
 *         schema:
 *           type: string
 *     responses:
 *       204:
 *         description: News deleted successfully
 *       404:
 *         description: News not found
 *       500:
 *         description: Internal server error
 */
router.delete('/news/:id', requireAdmin, deleteNewsController);

// Event management routes
/**
 * @swagger
 * /admin/events:
 *   post:
 *     summary: Create event
 *     description: Creates a new event.
 *     tags: [Events]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               date:
 *                 type: string
 *                 format: date-time
 *               location:
 *                 type: string
 *     responses:
 *       201:
 *         description: Event created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                 eventId:
 *                   type: string
 *       400:
 *         description: Bad request
 *       500:
 *         description: Internal server error
 */
router.post('/events', requireAdmin, createEventController);

/**
 * @swagger
 * /admin/events:
 *   get:
 *     summary: List events
 *     description: Retrieves a list of events.
 *     tags: [Events]
 *     responses:
 *       200:
 *         description: A list of events retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: string
 *                   title:
 *                     type: string
 *                   date:
 *                     type: string
 *                     format: date-time
 *                   location:
 *                     type: string
 *       404:
 *         description: No events found
 *       500:
 *         description: Internal server error
 */
router.get('/events', requireAdmin, listEventsController);

/**
 * @swagger
 * /admin/events/{id}:
 *   get:
 *     summary: Get event by ID
 *     description: Retrieves a specific event by ID.
 *     tags: [Events]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: The ID of the event
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Event retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: string
 *                 title:
 *                   type: string
 *                 date:
 *                   type: string
 *                   format: date-time
 *                 location:
 *                   type: string
 *       404:
 *         description: Event not found
 *       500:
 *         description: Internal server error
 */
router.get('/events/:id', requireAdmin, getEventController);

/**
 * @swagger
 * /admin/events/{id}:
 *   put:
 *     summary: Update event
 *     description: Updates an existing event.
 *     tags: [Events]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: The ID of the event
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               date:
 *                 type: string
 *                 format: date-time
 *               location:
 *                 type: string
 *     responses:
 *       200:
 *         description: Event updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *       400:
 *         description: Bad request
 *       404:
 *         description: Event not found
 *       500:
 *         description: Internal server error
 */
router.put('/events/:id', requireAdmin, updateEventController);

/**
 * @swagger
 * /admin/events/{id}:
 *   delete:
 *     summary: Delete event
 *     description: Deletes an event by ID.
 *     tags: [Events]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: The ID of the event
 *         schema:
 *           type: string
 *     responses:
 *       204:
 *         description: Event deleted successfully
 *       404:
 *         description: Event not found
 *       500:
 *         description: Internal server error
 */
router.delete('/events/:id', requireAdmin, deleteEventController);

// Testimony management routes
/**
 * @swagger
 * /admin/testimonies:
 *   get:
 *     summary: List testimonies
 *     description: Retrieves a list of testimonies.
 *     tags: [Testimonies]
 *     responses:
 *       200:
 *         description: A list of testimonies retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: string
 *                   name:
 *                     type: string
 *                   message:
 *                     type: string
 *                   createdAt:
 *                     type: string
 *                     format: date-time
 *       404:
 *         description: No testimonies found
 *       500:
 *         description: Internal server error
 */
router.get('/testimonies', requireAdmin, listTestimoniesController);

/**
 * @swagger
 * /admin/testimonies/{id}:
 *   get:
 *     summary: Get testimony by ID
 *     description: Retrieves a specific testimony by ID.
 *     tags: [Testimonies]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: The ID of the testimony
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Testimony retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: string
 *                 name:
 *                   type: string
 *                 message:
 *                   type: string
 *                 createdAt:
 *                   type: string
 *                   format: date-time
 *       404:
 *         description: Testimony not found
 *       500:
 *         description: Internal server error
 */
router.get('/testimonies/:id', requireAdmin, getTestimonyController);

/**
 * @swagger
 * /admin/testimonies/{id}/approve:
 *   post:
 *     summary: Approve testimony
 *     description: Approves a testimony by ID.
 *     tags: [Testimonies]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: The ID of the testimony
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Testimony approved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *       404:
 *         description: Testimony not found
 *       500:
 *         description: Internal server error
 */
router.post('/testimonies/:id/approve', requireAdmin, approveTestimonyController);

/**
 * @swagger
 * /admin/testimonies/{id}:
 *   delete:
 *     summary: Delete testimony
 *     description: Deletes a testimony by ID.
 *     tags: [Testimonies]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: The ID of the testimony
 *         schema:
 *           type: string
 *     responses:
 *       204:
 *         description: Testimony deleted successfully
 *       404:
 *         description: Testimony not found
 *       500:
 *         description: Internal server error
 */
router.delete('/testimonies/:id', requireAdmin, deleteTestimonyController);

// Admission management routes
/**
 * @swagger
 * /admin/admissions:
 *   get:
 *     summary: List admissions
 *     description: Retrieves a list of admissions.
 *     tags: [Admissions]
 *     responses:
 *       200:
 *         description: A list of admissions retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: string
 *                   surname:
 *                     type: string
 *                   firstname:
 *                     type: string
 *                   dateOfBirth:
 *                     type: string
 *                     format: date
 *                   status:
 *                     type: string
 *       404:
 *         description: No admissions found
 *       500:
 *         description: Internal server error
 */
router.get('/admissions', requireAdmin, listAdmissionsController);

/**
 * @swagger
 * /admin/admissions/{id}:
 *   get:
 *     summary: Get admission by ID
 *     description: Retrieves a specific admission by ID.
 *     tags: [Admissions]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: The ID of the admission
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Admission retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: string
 *                 surname:
 *                   type: string
 *                 firstname:
 *                   type: string
 *                 dateOfBirth:
 *                   type: string
 *                   format: date
 *                 status:
 *                   type: string
 *       404:
 *         description: Admission not found
 *       500:
 *         description: Internal server error
 */
router.get('/admissions/:id', requireAdmin, getAdmissionController);

/**
 * @swagger
 * /admin/admissions/{id}/approve:
 *   post:
 *     summary: Approve admission
 *     description: Approves an admission by ID.
 *     tags: [Admissions]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: The ID of the admission
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Admission approved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *       404:
 *         description: Admission not found
 *       500:
 *         description: Internal server error
 */
router.post('/admissions/:id/approve', requireAdmin, approveAdmissionController);

/**
 * @swagger
 * /admin/admissions/{id}/reject:
 *   post:
 *     summary: Reject admission
 *     description: Rejects an admission by ID.
 *     tags: [Admissions]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: The ID of the admission
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Admission rejected successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *       404:
 *         description: Admission not found
 *       500:
 *         description: Internal server error
 */
router.post('/admissions/:id/reject', requireAdmin, rejectAdmissionController);

/**
 * @swagger
 * /admin/admissions/{id}:
 *   delete:
 *     summary: Delete admission
 *     description: Deletes an admission by ID.
 *     tags: [Admissions]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: The ID of the admission
 *         schema:
 *           type: string
 *     responses:
 *       204:
 *         description: Admission deleted successfully
 *       404:
 *         description: Admission not found
 *       500:
 *         description: Internal server error
 */
router.delete('/admissions/:id', requireAdmin, deleteAdmissionController);

// ---------- Church website CMS ----------

/**
 * @swagger
 * /admin/cms/schemas:
 *   get:
 *     summary: Field definitions of every website section (church or school; school keys start with `school.`)
 *     description: Used by the admin portal to build each section's edit form.
 *     tags: [Church CMS Admin]
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - in: query
 *         name: site
 *         description: Which website. Defaults to church.
 *         schema: { type: string, enum: [church, school], default: church }
 *     responses:
 *       200:
 *         description: Section definitions (key, page, label, anchor, fixed, fields)
 *       401:
 *         description: Unauthorized
 */
router.get('/cms/schemas', requireAdmin, getSchemasController);

/**
 * @swagger
 * /admin/cms/sections:
 *   get:
 *     summary: List website sections (enabled and disabled)
 *     tags: [Church CMS Admin]
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema: { type: string, enum: [layout, home, about, academic, admission, more, news, events] }
 *       - in: query
 *         name: site
 *         description: Which website. Defaults to church.
 *         schema: { type: string, enum: [church, school], default: church }
 *     responses:
 *       200:
 *         description: Sections ordered by page then order
 *       400:
 *         description: Unknown page
 *       401:
 *         description: Unauthorized
 */
router.get('/cms/sections', requireAdmin, listSectionsController);

/**
 * @swagger
 * /admin/cms/sections/order:
 *   patch:
 *     summary: Reorder the sections of a page
 *     tags: [Church CMS Admin]
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - in: query
 *         name: site
 *         description: Which website. Defaults to church.
 *         schema: { type: string, enum: [church, school], default: church }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [page, keys]
 *             properties:
 *               page: { type: string, example: about }
 *               keys:
 *                 type: array
 *                 description: Every section key of the page, in the new order
 *                 items: { type: string }
 *     responses:
 *       200:
 *         description: The page's sections in their new order
 *       400:
 *         description: Invalid page or keys
 */
router.patch('/cms/sections/order', requireAdmin, reorderSectionsController);

/**
 * @swagger
 * /admin/cms/sections/{key}:
 *   get:
 *     summary: Get one section
 *     tags: [Church CMS Admin]
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - in: path
 *         name: key
 *         required: true
 *         schema: { type: string, example: about.leadership }
 *     responses:
 *       200:
 *         description: The section
 *       404:
 *         description: Not found
 *   put:
 *     summary: Update a section's content and/or turn it on or off
 *     tags: [Church CMS Admin]
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - in: path
 *         name: key
 *         required: true
 *         schema: { type: string }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               content:
 *                 type: object
 *                 description: Must match the section's fields (see /admin/cms/schemas). Unknown keys are dropped.
 *               enabled:
 *                 type: boolean
 *     responses:
 *       200:
 *         description: The updated section
 *       400:
 *         description: Invalid content, or tried to turn off a layout section
 *       404:
 *         description: Not found
 */
router.get('/cms/sections/:key', requireAdmin, getSectionController);
router.put('/cms/sections/:key', requireAdmin, updateSectionController);

/**
 * @swagger
 * /admin/cms/sections/{key}/reset:
 *   post:
 *     summary: Reset a section's content to the original default
 *     tags: [Church CMS Admin]
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - in: path
 *         name: key
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: The reset section
 *       404:
 *         description: Not found
 */
router.post('/cms/sections/:key/reset', requireAdmin, resetSectionController);

/**
 * @swagger
 * /admin/media:
 *   post:
 *     summary: Upload an image to the media library
 *     description: JPG, PNG, WEBP or GIF, at most 5 MB. The returned `url` can be used in any image field.
 *     tags: [Church CMS Admin]
 *     security: [{ bearerAuth: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required: [file]
 *             properties:
 *               file: { type: string, format: binary }
 *               alt: { type: string }
 *     responses:
 *       201:
 *         description: The media entry (id, url, filename, mimeType, size, alt, createdAt)
 *       400:
 *         description: Missing file, wrong type or too large
 *   get:
 *     summary: List the media library, newest first
 *     tags: [Church CMS Admin]
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: Media entries
 */
router.post('/media', requireAdmin, imageUpload.single('file'), uploadMediaController);
router.get('/media', requireAdmin, listMediaController);

/**
 * @swagger
 * /admin/media/{id}:
 *   delete:
 *     summary: Delete an image from the media library (and its file)
 *     tags: [Church CMS Admin]
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Deleted
 *       404:
 *         description: Not found
 */
router.delete('/media/:id', requireAdmin, deleteMediaController);

export default router;