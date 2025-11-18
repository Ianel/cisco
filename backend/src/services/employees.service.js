import db from "../config/db.js";
import { CustomError } from "../utils/helpers.js";

/**
 * Get all employees from database
 * @returns {Promise<Array>} Array of all employees
 */
const fetchAllEmployees = async () => {
  const sql = "SELECT * FROM Employees";
  const [rows] = await db.query(sql);
  return rows || [];
};

/**
 * Find employee by ID
 * @param {number} employeeId - Employee ID
 * @returns {Promise<Object|null>} Employee object or null
 */
const findEmployeeById = async (employeeId) => {
  const sql = "SELECT * FROM Employees WHERE employee_id = ?";
  const [rows] = await db.execute(sql, [employeeId]);
  return rows && rows.length > 0 ? rows[0] : null;
};

/**
 * Search employee by name using EmployeeView
 * @param {string} name - Name to search for
 * @returns {Promise<Object|null>} Employee object or null
 */
const searchEmployeeByName = async (name) => {
  const sql =
    "SELECT * FROM EmployeeView WHERE fullname LIKE ? OR fullname_reverse LIKE ?";
  const like = `%${name}%`;
  const [rows] = await db.execute(sql, [like, like]);
  const employee = rows && rows.length > 0 ? rows[0] : null;

  if (!employee) {
    return null;
  }

  // Fetch full employee details
  return await findEmployeeById(employee.employee_id);
};

/**
 * Get all employees or search by name
 * @param {string|null} name - Optional name to search for
 * @returns {Promise<Object|Array>} Single employee or array of all employees
 * @throws {CustomError} If name search yields no results
 */
export const getEmployees = async (name = null) => {
  if (!name) {
    return await fetchAllEmployees();
  }

  const employee = await searchEmployeeByName(name);

  if (!employee) {
    throw new CustomError(`No employee matching "${name}" found`, 404);
  }

  return employee;
};

/**
 * Get employee by ID
 * @param {number} employeeId - Employee ID
 * @returns {Promise<Object>} Employee object
 * @throws {CustomError} If employee not found
 */
export const getEmployeeById = async (employeeId) => {
  const employee = await findEmployeeById(employeeId);

  if (!employee) {
    throw new CustomError(`Employee with id ${employeeId} not found`, 404);
  }

  return employee;
};

/**
 * Create new employee
 * @param {Object} employeeData - Employee data
 * @returns {Promise<Object>} Created employee object
 * @throws {CustomError} If required fields are missing
 */
export const createEmployee = async (employeeData) => {
  const {
    service_id,
    first_name,
    last_name = null,
    address,
    hiring_date,
    phone_number,
    email = null,
    salary,
    photo_url = null,
    job_title,
    cin_number,
  } = employeeData;

  // Validate required fields
  if (
    !first_name ||
    !address ||
    !hiring_date ||
    !phone_number ||
    salary === undefined ||
    !job_title ||
    !cin_number
  ) {
    throw new CustomError(
      "Missing required fields: first_name, address, hiring_date, phone_number, salary, job_title, cin_number",
      400,
    );
  }

  const sql = `INSERT INTO Employees
    (service_id, first_name, last_name, address, hiring_date, phone_number, email, salary, photo_url, job_title, cin_number)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;

  const svcId = service_id ? Number(service_id) : null;

  const [result] = await db.execute(sql, [
    svcId,
    first_name,
    last_name,
    address,
    hiring_date,
    phone_number,
    email,
    salary,
    photo_url,
    job_title,
    cin_number,
  ]);

  return await findEmployeeById(result.insertId);
};

/**
 * Update employee by ID
 * @param {number} employeeId - Employee ID
 * @param {Object} updateData - Fields to update
 * @returns {Promise<Object>} Updated employee object
 * @throws {CustomError} If no fields provided or employee not found
 */
export const updateEmployee = async (employeeId, updateData) => {
  const updatable = [
    "service_id",
    "first_name",
    "last_name",
    "address",
    "hiring_date",
    "phone_number",
    "email",
    "salary",
    "photo_url",
    "job_title",
    "cin_number",
  ];

  const setParts = [];
  const params = [];

  for (const field of updatable) {
    if (Object.prototype.hasOwnProperty.call(updateData, field)) {
      let val = updateData[field];

      if (field === "service_id") {
        val =
          val === null || val === undefined || val === "" ? null : Number(val);
      }
      if (field === "salary") {
        val =
          val === null || val === undefined || val === "" ? null : Number(val);
      }

      setParts.push(`${field} = ?`);
      params.push(val);
    }
  }

  if (setParts.length === 0) {
    throw new CustomError("No fields provided to update", 400);
  }

  const sql = `UPDATE Employees SET ${setParts.join(", ")} WHERE employee_id = ?`;
  params.push(employeeId);

  const [result] = await db.execute(sql, params);

  if (result.affectedRows === 0) {
    throw new CustomError(`Employee with id ${employeeId} not found`, 404);
  }

  return await findEmployeeById(employeeId);
};

/**
 * Delete employee by ID
 * @param {number} employeeId - Employee ID
 * @returns {Promise<void>}
 * @throws {CustomError} If employee not found
 */
export const deleteEmployee = async (employeeId) => {
  const sql = "DELETE FROM Employees WHERE employee_id = ?";
  const [result] = await db.execute(sql, [employeeId]);

  if (result.affectedRows === 0) {
    throw new CustomError(`Employee with id ${employeeId} not found`, 404);
  }
};

export default {
  getEmployees,
  getEmployeeById,
  createEmployee,
  updateEmployee,
  deleteEmployee,
  findEmployeeById,
  searchEmployeeByName,
};
