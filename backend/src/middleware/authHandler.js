import jwt from "jsonwebtoken";
import { env } from "../utils/constants.js";
import { CustomError } from "../utils/helpers.js";

const SECRET =
  (env && env.JWT_SECRET_KEY) ||
  process.env.JWT_SECRET_KEY ||
  "change_this_in_production";

/**
 * Require a valid Bearer JWT. On success attaches payload to req.user.
 */
export const authMiddleware = (req, res, next) => {
  const auth = (req.headers && req.headers.authorization) || "";
  if (!auth.startsWith("Bearer ")) {
    throw new CustomError("Authorization token required", 401);
  }

  const token = auth.split(" ")[1];

  try {
    const payload = jwt.verify(token, SECRET);
    req.user = payload;
    return next();
  } catch (err) {
    next(err);
  }
};

/**
 * Optional auth: if a valid Bearer token is provided, attach req.user, otherwise continue silently.
 * Useful for routes that can serve both anonymous and authenticated clients.
 */
export const optionalAuth = (req, res, next) => {
  const auth = (req.headers && req.headers.authorization) || "";
  if (auth.startsWith("Bearer ")) {
    const token = auth.split(" ")[1];
    try {
      req.user = jwt.verify(token, SECRET);
    } catch {
      // ignore invalid token for optional auth
    }
  }
  return next();
};

export default authMiddleware;
