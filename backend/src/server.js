import "dotenv/config";

import app from "./app.js";
import { env } from "./utils/constants.js";
import { checkDbConnection } from "./utils/db.js";

const PORT = env.PORT || 4000;

app.listen(PORT, async () => {
  console.log(`Server running on: http://localhost:4000`);
  console.log(`📚 API Documentation: http://localhost:${PORT}/api-docs`);
  checkDbConnection();
});
