import db from "../config/db.js";
import { CustomError } from "../utils/helpers.js";

/**
 * Get all services from database
 * @returns {Promise<Array>} Array of all services
 */
const fetchAllServices = async () => {
  const sql = "SELECT * FROM Services";
  const [rows] = await db.query(sql);
  return rows || [];
};

/**
 * Find service by ID
 * @param {number} serviceId - Service ID
 * @returns {Promise<Object|null>} Service object or null
 */
const findServiceById = async (serviceId) => {
  const sql = "SELECT * FROM Services WHERE service_id = ?";
  const [rows] = await db.execute(sql, [serviceId]);
  return rows && rows.length > 0 ? rows[0] : null;
};

/**
 * Find service by label
 * @param {string} label - Service label
 * @returns {Promise<Object|null>} Service object or null
 */
const findServiceByLabel = async (label) => {
  const sql = "SELECT * FROM Services WHERE label = ?";
  const [rows] = await db.execute(sql, [label]);
  return rows && rows.length > 0 ? rows[0] : null;
};

/**
 * Normalize responsible_id to number or null
 * @param {any} responsibleId - Responsible ID value
 * @returns {number|null} Normalized responsible ID
 */
const normalizeResponsibleId = (responsibleId) => {
  if (typeof responsibleId === "number") {
    return responsibleId;
  }
  if (responsibleId) {
    return Number(responsibleId);
  }
  return null;
};

/**
 * Get all services or search by label
 * @param {string|null} label - Optional label to search for
 * @returns {Promise<Object|Array>} Single service or array of all services
 * @throws {CustomError} If label search yields no results
 */
export const getServices = async (label = null) => {
  if (!label) {
    return await fetchAllServices();
  }

  const service = await findServiceByLabel(label);

  if (!service) {
    throw new CustomError(`Service with label ${label} not found`, 404);
  }

  return service;
};

/**
 * Get service by ID
 * @param {number} serviceId - Service ID
 * @returns {Promise<Object>} Service object
 * @throws {CustomError} If service not found
 */
export const getServiceById = async (serviceId) => {
  const service = await findServiceById(serviceId);

  if (!service) {
    throw new CustomError(`Service with id ${serviceId} not found`, 404);
  }

  return service;
};

/**
 * Create new service
 * @param {Object} serviceData - Service data
 * @param {string} serviceData.label - Service label (required)
 * @param {number|null} serviceData.responsible_id - Responsible employee ID (optional)
 * @returns {Promise<Object>} Created service object
 * @throws {CustomError} If label is missing
 */
export const createService = async (serviceData) => {
  const { label, responsible_id } = serviceData;

  if (!label) {
    throw new CustomError("Label is required", 400);
  }

  const normalizedResponsibleId = normalizeResponsibleId(responsible_id);

  const sql = "INSERT INTO Services (label, responsible_id) VALUES (?, ?)";
  const [result] = await db.execute(sql, [label, normalizedResponsibleId]);

  return await findServiceById(result.insertId);
};

/**
 * Update service by ID
 * @param {number} serviceId - Service ID
 * @param {Object} updateData - Fields to update
 * @param {string} updateData.label - Service label (optional)
 * @param {number|null} updateData.responsible_id - Responsible employee ID (optional)
 * @returns {Promise<Object>} Updated service object
 * @throws {CustomError} If no fields provided to update
 */
export const updateService = async (serviceId, updateData) => {
  const { label, responsible_id } = updateData;

  // Require at least one field to update
  if (label === undefined && responsible_id === undefined) {
    throw new CustomError("Nothing to update", 400);
  }

  const normalizedResponsibleId = normalizeResponsibleId(responsible_id);

  const sql =
    "UPDATE Services SET label = COALESCE(?, label), responsible_id = ? WHERE service_id = ?";
  await db.execute(sql, [label ?? null, normalizedResponsibleId, serviceId]);

  return await findServiceById(serviceId);
};

/**
 * Delete service by ID
 * @param {number} serviceId - Service ID
 * @returns {Promise<void>}
 */
export const deleteService = async (serviceId) => {
  const sql = "DELETE FROM Services WHERE service_id = ?";
  await db.execute(sql, [serviceId]);
};

export default {
  getServices,
  getServiceById,
  createService,
  updateService,
  deleteService,
  findServiceById,
  findServiceByLabel,
};
