// Load modules
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const { Sequelize } = require("sequelize");
const sequelize = require("./config/db");
const Student = require("./models/Student");

// Load environment variables
dotenv.config();

// Routers
const studentRouter = require("./routes/students"); // CommonJS
const authRouter = require("./routes/auth");         // CommonJS

// Initialize app
const app = express();

// Middleware
app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
  })
);
app.use(express.json());

// Test database connection
sequelize
  .authenticate()
  .then(() => console.log("✅ PostgreSQL connected"))
  .catch((err) => console.error("❌ Error connecting to PostgreSQL:", err));

// Simple route
app.get("/", (req, res) => res.send("Hostel API running with PostgreSQL"));

// Mount routers
app.use("/api/students", studentRouter);
app.use("/api/auth", authRouter);

// Start server
const PORT = process.env.PORT || 5001;
sequelize
  .sync({ alter: true }) // this auto-creates or updates tables
  .then(() => {
    console.log("✅ Tables synced successfully");
    app.listen(PORT, () => console.log(`🚀 Server listening on port ${PORT}`));
  })
  .catch((err) => console.error("❌ Error syncing tables:", err));

module.exports = { sequelize }; // export sequelize for models to use
