import db from "../config/db.js";

export const checkDbConnection = async () => {
  try {
    await db.ping();
    console.log("DB Connection success");
  } catch (err) {
    console.error(err);
  }
};
