import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import itemRoutes from "./routes/itemRoutes.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Request logging middleware
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
  next();
});

console.log("Setting up routes...");

// Test route
app.get("/", (req, res) => {
  console.log("GET / called");
  res.send("API Running");
});

// API routes
console.log("Mounting itemRoutes at /api/items");
app.use("/api/items", itemRoutes);
console.log("Routes mounted successfully");

// 404 handler
app.use((req, res) => {
  console.log(`404 - Path requested: ${req.method} ${req.path}`);
  res.status(404).json({ error: "Not Found", path: req.path });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error("Error middleware:", err);
  res.status(500).json({ error: err.message });
});

// DB connect
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log("MongoDB Error:", err));

app.listen(5000, () => {
  console.log("Server running on port 5000");
});