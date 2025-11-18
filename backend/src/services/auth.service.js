import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

import db from "../config/db.js";
import { env } from "../utils/constants.js";
import { CustomError } from "../utils/helpers.js";

/**
 * Find user by email
 * @param {string} email - User email
 * @returns {Promise<Object|null>} User object or null
 */
const findUserByEmail = async (email) => {
  const sql =
    "SELECT user_id, email, password, fullname FROM Users WHERE email = ?";
  const [rows] = await db.execute(sql, [email]);
  return rows && rows.length > 0 ? rows[0] : null;
};

/**
 * Find user by ID
 * @param {number} userId - User ID
 * @returns {Promise<Object|null>} User object or null
 */
const findUserById = async (userId) => {
  const sql = "SELECT user_id, email, fullname FROM Users WHERE user_id = ?";
  const [rows] = await db.execute(sql, [userId]);
  return rows && rows.length > 0 ? rows[0] : null;
};

/**
 * Create new user
 * @param {string} email - User email
 * @param {string} password - User password (will be hashed)
 * @param {string} fullname - User full name
 * @returns {Promise<Object>} Created user object
 */
const createUser = async (email, password, fullname) => {
  const hashedPassword = await bcrypt.hash(password, 10);
  const sql = "INSERT INTO Users (email, password, fullname) VALUES (?, ?, ?)";
  const [results] = await db.execute(sql, [email, hashedPassword, fullname]);

  return await findUserById(results.insertId);
};

/**
 * Verify password against hashed password
 * @param {string} plainPassword - Plain text password
 * @param {string} hashedPassword - Hashed password from database
 * @returns {Promise<boolean>} True if password matches
 */
const verifyPassword = async (plainPassword, hashedPassword) => {
  return await bcrypt.compare(plainPassword, hashedPassword);
};

/**
 * Generate JWT token
 * @param {number} userId - User ID
 * @returns {string} JWT token
 */
const generateToken = (userId) => {
  return jwt.sign({ user_id: userId }, env.JWT_SECRET_KEY, { expiresIn: "1h" });
};

/**
 * Register a new user
 * @param {string} email - User email
 * @param {string} password - User password
 * @param {string} fullname - User full name
 * @returns {Promise<Object>} Created user object (without password)
 * @throws {CustomError} If validation fails or user already exists
 */
export const registerUser = async (email, password, fullname) => {
  if (!email || !password) {
    throw new CustomError("Email and Password are required !", 400);
  }

  const existingUser = await findUserByEmail(email);

  if (existingUser) {
    throw new CustomError("User already exists !", 403);
  }

  const createdUser = await createUser(email, password, fullname);

  if (!createdUser) {
    throw new CustomError("Failed to create user", 500);
  }

  return createdUser;
};

/**
 * Login user and generate token
 * @param {string} email - User email
 * @param {string} password - User password
 * @returns {Promise<string>} JWT token
 * @throws {CustomError} If validation fails or credentials are invalid
 */
export const loginUser = async (email, password) => {
  if (!email || !password) {
    throw new CustomError("Email and Password are required !", 400);
  }

  const user = await findUserByEmail(email);

  if (!user) {
    throw new CustomError("Invalid credentials", 401);
  }

  const isPasswordValid = await verifyPassword(password, user.password);

  if (!isPasswordValid) {
    throw new CustomError("Invalid credentials", 401);
  }

  const token = generateToken(user.user_id);

  return token;
};

export default {
  registerUser,
  loginUser,
  findUserByEmail,
  findUserById,
};
