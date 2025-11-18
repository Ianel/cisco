import db from "../config/db.js";
import { CustomError } from "../utils/helpers.js";

/**
 * Get all timeoff types from database
 * @returns {Promise<Array>} Array of all timeoff types
 */
const fetchAllTimeoffTypes = async () => {
  const sql = "SELECT * FROM Timeoff_types ORDER BY timeoff_type_id";
  const [rows] = await db.query(sql);
  return rows || [];
};

/**
 * Find timeoff type by ID
 * @param {number} timeoffTypeId - Timeoff type ID
 * @returns {Promise<Object|null>} Timeoff type object or null
 */
const findTimeoffTypeById = async (timeoffTypeId) => {
  const sql = "SELECT * FROM Timeoff_types WHERE timeoff_type_id = ? LIMIT 1";
  const [rows] = await db.execute(sql, [timeoffTypeId]);
  return rows && rows.length > 0 ? rows[0] : null;
};

/**
 * Find timeoff type by label
 * @param {string} label - Timeoff type label
 * @returns {Promise<Object|null>} Timeoff type object or null
 */
const findTimeoffTypeByLabel = async (label) => {
  const sql = "SELECT * FROM Timeoff_types WHERE label = ? LIMIT 1";
  const [rows] = await db.execute(sql, [label]);
  return rows && rows.length > 0 ? rows[0] : null;
};

/**
 * Validate and trim label
 * @param {any} label - Label value to validate
 * @param {boolean} required - Whether label is required
 * @returns {string} Trimmed label
 * @throws {CustomError} If validation fails
 */
const validateLabel = (label, required = true) => {
  if (label === undefined) {
    if (required) {
      throw new CustomError("label is required", 400);
    }
    throw new CustomError("No fields provided to update", 400);
  }

  if (typeof label !== "string" || !label.trim()) {
    throw new CustomError("label cannot be empty", 400);
  }

  return label.trim();
};

/**
 * Get all timeoff types or search by label
 * @param {string|null} label - Optional label to search for
 * @returns {Promise<Object|Array>} Single timeoff type or array of all types
 * @throws {CustomError} If label search yields no results
 */
export const getTimeoffTypes = async (label = null) => {
  if (!label) {
    return await fetchAllTimeoffTypes();
  }

  const timeoffType = await findTimeoffTypeByLabel(label);

  if (!timeoffType) {
    throw new CustomError(`Timeoff type with label "${label}" not found`, 404);
  }

  return timeoffType;
};

/**
 * Get timeoff type by ID
 * @param {number} timeoffTypeId - Timeoff type ID
 * @returns {Promise<Object>} Timeoff type object
 * @throws {CustomError} If timeoff type not found
 */
export const getTimeoffTypeById = async (timeoffTypeId) => {
  const timeoffType = await findTimeoffTypeById(timeoffTypeId);

  if (!timeoffType) {
    throw new CustomError(
      `Timeoff type with id ${timeoffTypeId} not found`,
      404,
    );
  }

  return timeoffType;
};

/**
 * Create new timeoff type
 * @param {Object} timeoffTypeData - Timeoff type data
 * @param {string} timeoffTypeData.label - Timeoff type label (required)
 * @returns {Promise<Object>} Created timeoff type object
 * @throws {CustomError} If label is invalid
 */
export const createTimeoffType = async (timeoffTypeData) => {
  const { label } = timeoffTypeData;
  const validatedLabel = validateLabel(label, true);

  const sql = "INSERT INTO Timeoff_types (label) VALUES (?)";
  const [result] = await db.execute(sql, [validatedLabel]);

  return await findTimeoffTypeById(result.insertId);
};

/**
 * Update timeoff type by ID
 * @param {number} timeoffTypeId - Timeoff type ID
 * @param {Object} updateData - Fields to update
 * @param {string} updateData.label - Timeoff type label
 * @returns {Promise<Object>} Updated timeoff type object
 * @throws {CustomError} If validation fails or timeoff type not found
 */
export const updateTimeoffType = async (timeoffTypeId, updateData) => {
  const { label } = updateData;
  const validatedLabel = validateLabel(label, false);

  const sql = "UPDATE Timeoff_types SET label = ? WHERE timeoff_type_id = ?";
  const [result] = await db.execute(sql, [validatedLabel, timeoffTypeId]);

  if (result.affectedRows === 0) {
    throw new CustomError(
      `Timeoff type with id ${timeoffTypeId} not found`,
      404,
    );
  }

  return await findTimeoffTypeById(timeoffTypeId);
};

/**
 * Delete timeoff type by ID
 * @param {number} timeoffTypeId - Timeoff type ID
 * @returns {Promise<void>}
 * @throws {CustomError} If timeoff type not found
 */
export const deleteTimeoffType = async (timeoffTypeId) => {
  const sql = "DELETE FROM Timeoff_types WHERE timeoff_type_id = ?";
  const [result] = await db.execute(sql, [timeoffTypeId]);

  if (result.affectedRows === 0) {
    throw new CustomError(
      `Timeoff type with id ${timeoffTypeId} not found`,
      404,
    );
  }
};

export default {
  getTimeoffTypes,
  getTimeoffTypeById,
  createTimeoffType,
  updateTimeoffType,
  deleteTimeoffType,
  findTimeoffTypeById,
  findTimeoffTypeByLabel,
};
