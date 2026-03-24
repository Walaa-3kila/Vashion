const express = require("express");
const cors = require("cors");
const path = require("path");
require("dotenv").config();

// Import routes
const userRoutes = require("./routes/user.routes");
const categoryRoutes = require("./routes/category.routes");
const productRoutes = require("./routes/product.routes");
const measurementRoutes = require("./routes/measurement.routes");
const avatarRoutes = require("./routes/avatar.routes");
const orderRoutes = require("./routes/order.routes");
const wishlistRoutes = require("./routes/wishlist.routes");
const tryOnRoutes = require("./routes/tryOn.routes");

// Import middleware
const errorMiddleware = require("./middleware/error.middleware");

// Import services
const aiService = require("./services/ai.service");

// Initialize Express app
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "../public")));

// Serve uploads folder
app.use("/uploads", express.static(path.join(__dirname, "../uploads")));

// Health check endpoint
app.get("/health", (req, res) => {
  res.status(200).json({
    message: "✅ Vashion Backend is running",
    timestamp: new Date(),
    environment: process.env.NODE_ENV || "development",
  });
});

// API Routes
app.use("/api/users", userRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/products", productRoutes);
app.use("/api/measurements", measurementRoutes);
app.use("/api/avatars", avatarRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/wishlist", wishlistRoutes);
app.use("/api/try-on", tryOnRoutes);

// AI Service Status endpoint
app.get("/api/ai-service/status", async (req, res) => {
  try {
    const isConnected = await aiService.testConnection();
    res.status(200).json({
      message: "AI Service Status",
      connected: isConnected,
      serviceUrl: process.env.AI_SERVICE_URL || "http://localhost:5001",
    });
  } catch (error) {
    res.status(500).json({
      message: "Error checking AI service",
      connected: false,
      error: error.message,
    });
  }
});

// 404 Not Found
app.use(errorMiddleware.notFound);

// Error handling middleware
app.use(errorMiddleware.errorHandler);

module.exports = app;
