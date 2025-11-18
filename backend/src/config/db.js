import mysql from "mysql2/promise";
import { env } from "../utils/constants.js";

const db = await mysql.createConnection({
  host: env.DATABASE_HOST,
  user: env.DATABASE_USER,
  password: env.DATABASE_PASSWORD,
  port: env.DATABASE_PORT,
  database: env.DATABASE_NAME,
});

export default db;
