const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// Test Route
app.get("/", (req, res) => {
  res.json({
    message: "Backend is running successfully 🚀",
    time: new Date(),
  });
});

// Example API Route
app.get("/api/hello", (req, res) => {
  res.json({
    message: "Hello from EC2 Server 👋",
  });
});

const PORT = process.env.PORT || 3000;

// IMPORTANT: use 0.0.0.0 for EC2
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});
