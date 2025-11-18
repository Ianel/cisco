import express from "express";
import { uploadProfilePhoto } from "../controllers/images.controller.js";

const router = express.Router();

router.route("/").post(uploadProfilePhoto);

export default router;
