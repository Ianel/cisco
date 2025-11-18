import express from "express";
import {
  createTimeoff,
  deleteTimeoff,
  getAllTimeoffs,
  getTimeoffById,
  updateTimeoff,
} from "../controllers/timeoffs.controller.js";

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Timeoffs
 *   description: Time-off request management endpoints
 */

/**
 * @swagger
 * /timeoffs:
 *   get:
 *     summary: Get all timeoffs or filter by employee
 *     tags: [Timeoffs]
 *     operationId: getAllTimeoffs
 *     parameters:
 *       - in: query
 *         name: employee_id
 *         schema:
 *           type: integer
 *         description: Filter timeoffs by employee ID
 *         example: 1
 *     responses:
 *       200:
 *         description: Timeoffs retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: All timeoffs retrieved
 *                 data:
 *                   type: array
 *                   items:
 *                     allOf:
 *                       - $ref: '#/components/schemas/Timeoff'
 *                       - type: object
 *                         properties:
 *                           timeoff_type_label:
 *                             type: string
 *                             example: Vacation
 *                           first_name:
 *                             type: string
 *                             example: Alice
 *                           last_name:
 *                             type: string
 *                             example: Johnson
 *                           employee_number:
 *                             type: string
 *                             example: MEM0001
 *   post:
 *     summary: Create a new timeoff request
 *     tags: [Timeoffs]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - employee_id
 *               - timeoff_type_id
 *               - start_date
 *             properties:
 *               employee_id:
 *                 type: integer
 *                 example: 1
 *               timeoff_type_id:
 *                 type: integer
 *                 example: 1
 *               start_date:
 *                 type: string
 *                 format: date
 *                 example: 2024-12-20
 *               end_date:
 *                 type: string
 *                 format: date
 *                 nullable: true
 *                 example: 2024-12-27
 *               duration:
 *                 type: integer
 *                 nullable: true
 *                 example: 8
 *                 description: Duration in days (auto-calculated if not provided and end_date exists)
 *               status:
 *                 type: string
 *                 nullable: true
 *                 example: Pending
 *     responses:
 *       201:
 *         description: Timeoff created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: Timeoff created successfully
 *                 data:
 *                   $ref: '#/components/schemas/Timeoff'
 *       400:
 *         description: Missing required fields
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.route("/").get(getAllTimeoffs).post(createTimeoff);

/**
 * @swagger
 * /timeoffs/{id}:
 *   get:
 *     summary: Get timeoff by ID
 *     tags: [Timeoffs]
 *     operationId: getTimeoffById
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Timeoff ID
 *         example: 1
 *     responses:
 *       200:
 *         description: Timeoff retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: Timeoff 1 retrieved
 *                 data:
 *                   allOf:
 *                     - $ref: '#/components/schemas/Timeoff'
 *                     - type: object
 *                       properties:
 *                         timeoff_type_label:
 *                           type: string
 *                           example: Vacation
 *                         first_name:
 *                           type: string
 *                           example: Alice
 *                         last_name:
 *                           type: string
 *                           example: Johnson
 *                         employee_number:
 *                           type: string
 *                           example: MEM0001
 *       404:
 *         description: Timeoff not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *   put:
 *     summary: Update timeoff by ID
 *     tags: [Timeoffs]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Timeoff ID
 *         example: 1
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               employee_id:
 *                 type: integer
 *                 example: 1
 *               timeoff_type_id:
 *                 type: integer
 *                 example: 2
 *               start_date:
 *                 type: string
 *                 format: date
 *                 example: 2024-12-21
 *               end_date:
 *                 type: string
 *                 format: date
 *                 nullable: true
 *                 example: 2024-12-28
 *               duration:
 *                 type: integer
 *                 nullable: true
 *                 example: 8
 *                 description: Auto-recalculated if dates change but duration not provided
 *               status:
 *                 type: string
 *                 example: Approved
 *     responses:
 *       200:
 *         description: Timeoff updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: Timeoff 1 updated
 *                 data:
 *                   $ref: '#/components/schemas/Timeoff'
 *       400:
 *         description: No fields provided to update
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       404:
 *         description: Timeoff not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *   delete:
 *     summary: Delete timeoff by ID
 *     tags: [Timeoffs]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Timeoff ID
 *         example: 1
 *     responses:
 *       200:
 *         description: Timeoff deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: Timeoff with id 1 deleted
 *                 data:
 *                   type: null
 *       404:
 *         description: Timeoff not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router
  .route("/:id")
  .get(getTimeoffById)
  .put(updateTimeoff)
  .delete(deleteTimeoff);

export default router;
