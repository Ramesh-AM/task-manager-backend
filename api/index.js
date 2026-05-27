const serverless = require("serverless-http");
const app = require("../src/app");
const connectDB = require("../src/config/db");

// In Vercel serverless environment env vars are provided by the platform.
// Connect to DB once per cold start.
connectDB();

module.exports = serverless(app);
