const express = require("express");
const serverless = require("serverless-http");
const cors = require("cors");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Test route
app.get("/api/message", (req, res) => {
  res.json({ message: "Hello! Your Express backend is working on Vercel." });
});

// Export as serverless function
module.exports = serverless(app);
