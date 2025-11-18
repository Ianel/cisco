import express from "express";
import {
  createEmployee,
  deleteEmployee,
  getAllEmployees,
  getEmployeeById,
  updateEmployee,
} from "../controllers/employees.controller.js";

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Employees
 *   description: Employee management endpoints
 */

/**
 * @swagger
 * /employees:
 *   get:
 *     summary: Get all employees or search by name
 *     tags: [Employees]
 *     operationId: getAllEmployees
 *     parameters:
 *       - in: query
 *         name: name
 *         schema:
 *           type: string
 *         description: Search employees by name (first or last)
 *         example: Alice Johnson
 *     responses:
 *       200:
 *         description: Employees retrieved successfully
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
 *                   example: All employees retrieved successfully
 *                 data:
 *                   oneOf:
 *                     - type: array
 *                       items:
 *                         $ref: '#/components/schemas/Employee'
 *                     - $ref: '#/components/schemas/Employee'
 *       404:
 *         description: Employee not found (when searching by name)
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *   post:
 *     summary: Create a new employee
 *     tags: [Employees]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - first_name
 *               - address
 *               - hiring_date
 *               - phone_number
 *               - salary
 *               - job_title
 *             properties:
 *               service_id:
 *                 type: integer
 *                 nullable: true
 *                 example: 1
 *               first_name:
 *                 type: string
 *                 example: Alice
 *               last_name:
 *                 type: string
 *                 nullable: true
 *                 example: Johnson
 *               address:
 *                 type: string
 *                 example: 123 Main St, San Francisco, CA
 *               hiring_date:
 *                 type: string
 *                 format: date
 *                 example: 2020-01-15
 *               phone_number:
 *                 type: string
 *                 example: +1-415-555-0101
 *               email:
 *                 type: string
 *                 format: email
 *                 nullable: true
 *                 example: alice.johnson@cisco.com
 *               salary:
 *                 type: integer
 *                 example: 95000
 *               photo_url:
 *                 type: string
 *                 nullable: true
 *                 example: https://example.com/photo.jpg
 *               job_title:
 *                 type: string
 *                 example: Senior Software Engineer
 *     responses:
 *       201:
 *         description: Employee created successfully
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
 *                   example: Employee created successfully
 *                 data:
 *                   $ref: '#/components/schemas/Employee'
 *       400:
 *         description: Missing required fields
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.route("/").get(getAllEmployees).post(createEmployee);

/**
 * @swagger
 * /employees/{id}:
 *   get:
 *     summary: Get employee by ID
 *     tags: [Employees]
 *     operationId: getEmployeeById
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Employee ID
 *         example: 1
 *     responses:
 *       200:
 *         description: Employee retrieved successfully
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
 *                   example: Employee with id #1 retrieved successfully
 *                 data:
 *                   $ref: '#/components/schemas/Employee'
 *       404:
 *         description: Employee not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *   put:
 *     summary: Update employee by ID
 *     tags: [Employees]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Employee ID
 *         example: 1
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               service_id:
 *                 type: integer
 *                 nullable: true
 *                 example: 2
 *               first_name:
 *                 type: string
 *                 example: Alice
 *               last_name:
 *                 type: string
 *                 example: Johnson
 *               address:
 *                 type: string
 *                 example: 456 Oak Ave, San Jose, CA
 *               hiring_date:
 *                 type: string
 *                 format: date
 *                 example: 2020-01-15
 *               phone_number:
 *                 type: string
 *                 example: +1-408-555-0102
 *               email:
 *                 type: string
 *                 format: email
 *                 example: alice.johnson@cisco.com
 *               salary:
 *                 type: integer
 *                 example: 100000
 *               photo_url:
 *                 type: string
 *                 nullable: true
 *                 example: https://example.com/new-photo.jpg
 *               job_title:
 *                 type: string
 *                 example: Lead Software Engineer
 *     responses:
 *       200:
 *         description: Employee updated successfully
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
 *                   example: "Employee with id: 1 updated successfully"
 *                 data:
 *                   $ref: '#/components/schemas/Employee'
 *       400:
 *         description: No fields provided to update
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       404:
 *         description: Employee not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *   delete:
 *     summary: Delete employee by ID
 *     tags: [Employees]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Employee ID
 *         example: 1
 *     responses:
 *       200:
 *         description: Employee deleted successfully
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
 *                   example: "Employee with id: 1 deleted successfully"
 *                 data:
 *                   type: null
 *       404:
 *         description: Employee not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router
  .route("/:id")
  .get(getEmployeeById)
  .put(updateEmployee)
  .delete(deleteEmployee);

export default router;
