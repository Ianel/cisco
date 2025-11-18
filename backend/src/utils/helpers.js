// Helper to compute inclusive days between two dates (YYYY-MM-DD)
export const computeDuration = (start, end) => {
  try {
    const s = new Date(start);
    const e = new Date(end);
    if (isNaN(s) || isNaN(e)) return null;
    const diff = Math.ceil((e - s) / (1000 * 60 * 60 * 24)) + 1; // inclusive
    return diff >= 0 ? diff : null;
  } catch {
    return null;
  }
};

export const send = (res, status, success, message, data = null) => {
  return res.status(status).json({ success, message, data });
};

export class CustomError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.name = "CustomError";
    this.statusCode = statusCode || 500;
  }
}
