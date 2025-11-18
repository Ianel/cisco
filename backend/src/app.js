import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import { setupSwagger } from "./config/swagger.js";

import authRoutes from "./routes/auth.routes.js";
import employeesRoutes from "./routes/employees.route.js";
import servicesRoutes from "./routes/services.route.js";
import timeoffsRoutes from "./routes/timeoffs.route.js";
import timeoffTypesRoutes from "./routes/timeoffTypes.route.js";
import usersRoutes from "./routes/users.routes.js";
import imagesRoutes from "./routes/images.route.js";

import upload from "./utils/upload.js";

import { errorMiddlewware } from "./middleware/errorHandler.js";
import { logMiddleware } from "./middleware/logHandler.js";
import authMiddleware from "./middleware/authHandler.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.use(logMiddleware);

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

setupSwagger(app);

app.get("/", (req, res) => {
  res.send("Hello from HR Management");
});

app.use(
  "/api/upload-profilePhoto",
  upload.single("profilePhoto"),
  imagesRoutes,
);
app.use("/api/auth", authRoutes);
app.use("/api/employees", authMiddleware, employeesRoutes);
app.use("/api/services", authMiddleware, servicesRoutes);
app.use("/api/timeoffs", authMiddleware, timeoffsRoutes);
app.use("/api/timeoff-types", authMiddleware, timeoffTypesRoutes);
app.use("/api/users", authMiddleware, usersRoutes);

app.use("/static", express.static(path.join(__dirname, "uploads")));

app.use(errorMiddlewware);

export default app;
