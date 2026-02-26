require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const jobRoutes = require("./routes/jobRoutes");
const taskRoutes = require("./routes/taskRoutes");

const app = express();

// -------- Middleware --------
app.use(cors());
app.use(express.json());

// -------- Routes --------
app.use("/auth", authRoutes);
app.use("/applications", jobRoutes);
app.use("/tasks", taskRoutes);

// -------- MongoDB --------
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected successfully"))
  .catch((err) => console.error("❌ MongoDB connection failed:", err.message));

// -------- Root --------
app.get("/", (req, res) => {
  res.send("API is running!");
});

// -------- Server --------
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
