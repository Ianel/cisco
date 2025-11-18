import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

import db from "../config/db.js";
import { env } from "../utils/constants.js";
import { CustomError } from "../utils/helpers.js";

/**
 * Get all users from database (without passwords)
 * @returns {Promise<Array>} Array of all users
 */
const fetchAllUsers = async () => {
  const sql = "SELECT user_id, email, fullname FROM Users ORDER BY user_id";
  const [rows] = await db.query(sql);
  return rows || [];
};

/**
 * Find user by ID (without password)
 * @param {number} userId - User ID
 * @returns {Promise<Object|null>} User object or null
 */
const findUserById = async (userId) => {
  const sql =
    "SELECT user_id, email, fullname FROM Users WHERE user_id = ? LIMIT 1";
  const [rows] = await db.execute(sql, [userId]);
  return rows && rows.length > 0 ? rows[0] : null;
};

/**
 * Check if email is already in use by another user
 * @param {string} email - Email to check
 * @param {number} excludeUserId - User ID to exclude from check
 * @returns {Promise<boolean>} True if email exists
 */
const isEmailTaken = async (email, excludeUserId) => {
  const sql = "SELECT user_id FROM Users WHERE email = ? AND user_id != ?";
  const [rows] = await db.execute(sql, [email, excludeUserId]);
  return rows && rows.length > 0;
};

/**
 * Extract user ID from JWT token
 * @param {string} token - JWT token
 * @returns {number} User ID from token payload
 * @throws {Error} If token is invalid
 */
const extractUserIdFromToken = (token) => {
  const payload = jwt.verify(token, env.JWT_SECRET_KEY);
  return payload.user_id;
};

/**
 * Get all users
 * @returns {Promise<Array>} Array of all users (without passwords)
 */
export const getUsers = async () => {
  return await fetchAllUsers();
};

/**
 * Get current user from request
 * @param {Object} req - Express request object
 * @returns {Promise<Object>} Current user object
 * @throws {CustomError} If token is missing or user not found
 */
export const getCurrentUser = async (req) => {
  let userId = null;

  // Try to get userId from req.user (if set by middleware)
  if (req.user && req.user.user_id) {
    userId = req.user.user_id;
  } else {
    // Extract from Authorization header
    const auth = (req.headers && req.headers.authorization) || "";

    if (!auth.startsWith("Bearer ")) {
      throw new CustomError("Authorization token required", 401);
    }

    const token = auth.split(" ")[1];
    userId = extractUserIdFromToken(token);
  }

  const user = await findUserById(userId);

  if (!user) {
    throw new CustomError("User not found", 404);
  }

  return user;
};

/**
 * Update user by ID
 * @param {number} userId - User ID
 * @param {Object} updateData - Fields to update
 * @returns {Promise<Object>} Updated user object
 * @throws {CustomError} If validation fails or user not found
 */
export const updateUser = async (userId, updateData) => {
  const setParts = [];
  const params = [];

  // Handle email update with uniqueness check
  if (Object.prototype.hasOwnProperty.call(updateData, "email")) {
    const email = updateData.email ? String(updateData.email).trim() : "";

    if (!email) {
      throw new CustomError("email cannot be empty", 400);
    }

    const emailTaken = await isEmailTaken(email, userId);

    if (emailTaken) {
      throw new CustomError("Email already in use", 400);
    }

    setParts.push("email = ?");
    params.push(email);
  }

  // Handle fullname update
  if (Object.prototype.hasOwnProperty.call(updateData, "fullname")) {
    const fullname =
      updateData.fullname === null ? null : String(updateData.fullname).trim();
    setParts.push("fullname = ?");
    params.push(fullname);
  }

  // Handle password update with hashing
  if (Object.prototype.hasOwnProperty.call(updateData, "password")) {
    const pw = updateData.password;

    if (!pw) {
      throw new CustomError("password cannot be empty", 400);
    }

    const hashed = await bcrypt.hash(String(pw), 10);
    setParts.push("password = ?");
    params.push(hashed);
  }

  if (setParts.length === 0) {
    throw new CustomError("No fields provided to update", 400);
  }

  const sql = `UPDATE Users SET ${setParts.join(", ")} WHERE user_id = ?`;
  params.push(userId);

  const [result] = await db.execute(sql, params);

  if (result.affectedRows === 0) {
    throw new CustomError(`User with id ${userId} not found`, 404);
  }

  return await findUserById(userId);
};

/**
 * Delete user by ID
 * @param {number} userId - User ID
 * @returns {Promise<void>}
 * @throws {CustomError} If user not found
 */
export const deleteUser = async (userId) => {
  const sql = "DELETE FROM Users WHERE user_id = ?";
  const [result] = await db.execute(sql, [userId]);

  if (result.affectedRows === 0) {
    throw new CustomError(`User with id ${userId} not found`, 404);
  }
};

export default {
  getUsers,
  getCurrentUser,
  updateUser,
  deleteUser,
  findUserById,
  isEmailTaken,
};
