import { CustomError, send } from "../utils/helpers.js";

export const uploadProfilePhoto = async (req, res, next) => {
  try {
    if (!req.file) {
      throw new CustomError("No file uploaded.", 400);
    }

    send(
      res,
      200,
      true,
      `Image uploaded successfully: ${req.file.filename}`,
      req.file.filename,
    );
  } catch (err) {
    next(err);
  }
};
