import express from "express";
import {
  createTimeoffType,
  deleteTimeoffType,
  getAllTimeoffTypes,
  getTimeoffTypeById,
  updateTimeoffType,
} from "../controllers/timeoffTypes.controller.js";

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Timeoff Types
 *   description: Time-off type management endpoints
 */

/**
 * @swagger
 * /timeoff-types:
 *   get:
 *     summary: Get all timeoff types or filter by label
 *     tags: [Timeoff Types]
 *     operationId: getAllTimeoffTypes
 *     parameters:
 *       - in: query
 *         name: label
 *         schema:
 *           type: string
 *         description: Filter timeoff types by label
 *         example: Vacation
 *     responses:
 *       200:
 *         description: Timeoff types retrieved successfully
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
 *                   example: All timeoff types retrieved
 *                 data:
 *                   oneOf:
 *                     - type: array
 *                       items:
 *                         $ref: '#/components/schemas/TimeoffType'
 *                     - $ref: '#/components/schemas/TimeoffType'
 *       404:
 *         description: Timeoff type not found (when filtering by label)
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *   post:
 *     summary: Create a new timeoff type
 *     tags: [Timeoff Types]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - label
 *             properties:
 *               label:
 *                 type: string
 *                 example: Vacation
 *     responses:
 *       201:
 *         description: Timeoff type created successfully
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
 *                   example: Timeoff type created
 *                 data:
 *                   $ref: '#/components/schemas/TimeoffType'
 *       400:
 *         description: Label is required or cannot be empty
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.route("/").get(getAllTimeoffTypes).post(createTimeoffType);

/**
 * @swagger
 * /timeoff-types/{id}:
 *   get:
 *     summary: Get timeoff type by ID
 *     tags: [Timeoff Types]
 *     operationId: getTimeoffTypeById
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Timeoff type ID
 *         example: 1
 *     responses:
 *       200:
 *         description: Timeoff type retrieved successfully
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
 *                   example: Timeoff type 1 retrieved
 *                 data:
 *                   $ref: '#/components/schemas/TimeoffType'
 *       404:
 *         description: Timeoff type not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *   put:
 *     summary: Update timeoff type by ID
 *     tags: [Timeoff Types]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Timeoff type ID
 *         example: 1
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - label
 *             properties:
 *               label:
 *                 type: string
 *                 example: Annual Leave
 *     responses:
 *       200:
 *         description: Timeoff type updated successfully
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
 *                   example: Timeoff type 1 updated
 *                 data:
 *                   $ref: '#/components/schemas/TimeoffType'
 *       400:
 *         description: No fields provided to update or label cannot be empty
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       404:
 *         description: Timeoff type not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *   delete:
 *     summary: Delete timeoff type by ID
 *     tags: [Timeoff Types]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Timeoff type ID
 *         example: 1
 *     responses:
 *       200:
 *         description: Timeoff type deleted successfully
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
 *                   example: Timeoff type 1 deleted
 *                 data:
 *                   type: null
 *       404:
 *         description: Timeoff type not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router
  .route("/:id")
  .get(getTimeoffTypeById)
  .put(updateTimeoffType)
  .delete(deleteTimeoffType);

export default router;
