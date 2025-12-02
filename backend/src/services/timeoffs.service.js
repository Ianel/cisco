import db from "../config/db.js";
import { computeDuration, CustomError } from "../utils/helpers.js";

/**
 * Convert date string to MySQL date format (YYYY-MM-DD)
 * @param {string} dateStr - Date string to convert
 * @returns {string|null} Converted date string or null if input is invalid
 */
function toMySQLDate(dateStr) {
  if (!dateStr) return null;
  // Remove 'T' and 'Z', keep only date part
  return dateStr.split("T")[0];
}

/**
 * Get all timeoffs with related data
 * @returns {Promise<Array>} Array of all timeoffs with employee and type info
 */
const fetchAllTimeoffs = async () => {
  const sql = `
    SELECT t.*, 
           tt.label AS timeoff_type_label,
           e.first_name, e.last_name
    FROM Timeoffs t
    LEFT JOIN Timeoff_types tt ON t.timeoff_type_id = tt.timeoff_type_id
    LEFT JOIN Employees e ON t.employee_id = e.employee_id
    ORDER BY t.start_date DESC, t.timeoff_id DESC
  `;
  const [rows] = await db.query(sql);
  return rows || [];
};

/**
 * Get timeoffs for specific employee
 * @param {number} employeeId - Employee ID
 * @returns {Promise<Array>} Array of timeoffs for the employee
 */
const fetchTimeoffsByEmployeeId = async (employeeId) => {
  const sql = `
    SELECT t.*, tt.label AS timeoff_type_label
    FROM Timeoffs t
    LEFT JOIN Timeoff_types tt ON t.timeoff_type_id = tt.timeoff_type_id
    WHERE t.employee_id = ?
    ORDER BY t.start_date DESC
  `;
  const [rows] = await db.execute(sql, [employeeId]);
  return rows || [];
};

/**
 * Find timeoff by ID with full details
 * @param {number} timeoffId - Timeoff ID
 * @returns {Promise<Object|null>} Timeoff object with employee and type info or null
 */
const findTimeoffById = async (timeoffId) => {
  const sql = `
    SELECT t.*, tt.label AS timeoff_type_label, e.first_name, e.last_name
    FROM Timeoffs t
    LEFT JOIN Timeoff_types tt ON t.timeoff_type_id = tt.timeoff_type_id
    LEFT JOIN Employees e ON t.employee_id = e.employee_id
    WHERE t.timeoff_id = ?
    LIMIT 1
  `;
  const [rows] = await db.execute(sql, [timeoffId]);
  return rows && rows.length > 0 ? rows[0] : null;
};

/**
 * Find basic timeoff record by ID (without joins)
 * @param {number} timeoffId - Timeoff ID
 * @returns {Promise<Object|null>} Basic timeoff object or null
 */
const findBasicTimeoffById = async (timeoffId) => {
  const sql = "SELECT * FROM Timeoffs WHERE timeoff_id = ?";
  const [rows] = await db.execute(sql, [timeoffId]);
  return rows && rows.length > 0 ? rows[0] : null;
};

/**
 * Compute duration if both dates are present and duration not provided
 * @param {string} startDate - Start date
 * @param {string|null} endDate - End date
 * @param {number|null} duration - Provided duration
 * @returns {number|null} Computed or provided duration
 */
const computeTimeoffDuration = (startDate, endDate, duration) => {
  if ((duration === null || duration === undefined) && endDate) {
    return computeDuration(startDate, endDate);
  }
  return duration === undefined ? null : duration;
};

/**
 * Get all timeoffs or filter by employee
 * @param {number|null} employeeId - Optional employee ID to filter
 * @returns {Promise<Array>} Array of timeoffs
 */
export const getTimeoffs = async (employeeId = null) => {
  if (!employeeId) {
    return await fetchAllTimeoffs();
  }
  return await fetchTimeoffsByEmployeeId(employeeId);
};

/**
 * Get timeoff by ID
 * @param {number} timeoffId - Timeoff ID
 * @returns {Promise<Object>} Timeoff object with full details
 * @throws {CustomError} If timeoff not found
 */
export const getTimeoffById = async (timeoffId) => {
  const timeoff = await findTimeoffById(timeoffId);

  if (!timeoff) {
    throw new CustomError(`Timeoff with id ${timeoffId} not found`, 404);
  }

  return timeoff;
};

/**
 * Create new timeoff
 * @param {Object} timeoffData - Timeoff data
 * @returns {Promise<Object>} Created timeoff object with full details
 * @throws {CustomError} If required fields are missing
 */
export const createTimeoff = async (timeoffData) => {
  const {
    employee_id,
    timeoff_type_id,
    start_date,
    end_date = null,
    duration = null,
    status = null,
  } = timeoffData;

  // Validate required fields
  if (!employee_id || !timeoff_type_id || !start_date) {
    throw new CustomError(
      "Missing required fields: employee_id, timeoff_type_id, start_date",
      400,
    );
  }

  // Ensure duration is a number or null
  let safeDuration = duration;
  if (safeDuration === "" || safeDuration === undefined) safeDuration = null;
  if (safeDuration !== null) safeDuration = Number(safeDuration);

  // Compute duration if needed
  const computedDuration = computeTimeoffDuration(
    start_date,
    end_date,
    safeDuration,
  );

  const sql = `
    INSERT INTO Timeoffs (employee_id, timeoff_type_id, start_date, end_date, duration, status)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  const params = [
    Number(employee_id),
    Number(timeoff_type_id),
    toMySQLDate(start_date),
    end_date ? toMySQLDate(end_date) : null,
    computedDuration,
    status || null,
  ];

  const [result] = await db.execute(sql, params);

  return await findTimeoffById(result.insertId);
};

/**
 * Update timeoff by ID
 * @param {number} timeoffId - Timeoff ID
 * @param {Object} updateData - Fields to update
 * @returns {Promise<Object>} Updated timeoff object with full details
 * @throws {CustomError} If no fields provided or timeoff not found
 */
export const updateTimeoff = async (timeoffId, updateData) => {
  // Fetch existing record to compute duration if needed
  const existing = await findBasicTimeoffById(timeoffId);

  if (!existing) {
    throw new CustomError(`Timeoff with id ${timeoffId} not found`, 404);
  }

  const updatable = [
    "employee_id",
    "timeoff_type_id",
    "start_date",
    "end_date",
    "duration",
    "status",
  ];

  const setParts = [];
  const params = [];

  for (const field of updatable) {
    if (Object.prototype.hasOwnProperty.call(updateData, field)) {
      let val = updateData[field];

      if (field === "employee_id" || field === "timeoff_type_id") {
        val =
          val === null || val === undefined || val === "" ? null : Number(val);
      }
      if ((field === "start_date" || field === "end_date") && val) {
        val = toMySQLDate(val);
      }

      setParts.push(`${field} = ?`);
      params.push(val === undefined ? null : val);
    }
  }

  if (setParts.length === 0) {
    throw new CustomError("No fields provided to update", 400);
  }

  // Auto-compute duration if start_date or end_date changed but duration not provided
  const willHaveStart = Object.prototype.hasOwnProperty.call(
    updateData,
    "start_date",
  )
    ? updateData.start_date
    : existing.start_date;

  const willHaveEnd = Object.prototype.hasOwnProperty.call(
    updateData,
    "end_date",
  )
    ? updateData.end_date
    : existing.end_date;

  const durationProvided = Object.prototype.hasOwnProperty.call(
    updateData,
    "duration",
  );

  if (!durationProvided && willHaveStart && willHaveEnd) {
    const newDuration = computeDuration(willHaveStart, willHaveEnd);
    setParts.push("duration = ?");
    params.push(newDuration);
  }

  const sql = `UPDATE Timeoffs SET ${setParts.join(", ")} WHERE timeoff_id = ?`;
  params.push(timeoffId);

  const [result] = await db.execute(sql, params);

  if (result.affectedRows === 0) {
    throw new CustomError(`Timeoff with id ${timeoffId} not found`, 404);
  }

  return await findTimeoffById(timeoffId);
};

/**
 * Delete timeoff by ID
 * @param {number} timeoffId - Timeoff ID
 * @returns {Promise<void>}
 * @throws {CustomError} If timeoff not found
 */
export const deleteTimeoff = async (timeoffId) => {
  const sql = "DELETE FROM Timeoffs WHERE timeoff_id = ?";
  const [result] = await db.execute(sql, [timeoffId]);

  if (result.affectedRows === 0) {
    throw new CustomError(`Timeoff with id ${timeoffId} not found`, 404);
  }
};

export default {
  getTimeoffs,
  getTimeoffById,
  createTimeoff,
  updateTimeoff,
  deleteTimeoff,
  findTimeoffById,
  fetchTimeoffsByEmployeeId,
};
