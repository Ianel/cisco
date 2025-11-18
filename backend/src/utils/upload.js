// server.js or a dedicated upload.js file
import multer from "multer";

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "src/uploads/"); // Store files in the 'uploads' directory
  },
  filename: function (req, file, cb) {
    // Generate a unique filename using timestamp and original extension
    cb(
      null,
      file.fieldname +
        "-" +
        Date.now() +
        "." +
        file.originalname.split(".").pop(),
    );
  },
});

const upload = multer({ storage: storage });
export default upload; // Export if in a separate file
