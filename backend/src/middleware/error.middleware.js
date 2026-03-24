// Global Error Handling Middleware
exports.errorHandler = (err, req, res, next) => {
  console.error("Error:", err.message);

  // Validation errors
  if (err.name === "ValidationError") {
    return res.status(400).json({
      message: "Validation error",
      errors: err.errors,
    });
  }

  // Database errors
  if (err.sqlState) {
    return res.status(400).json({
      message: "Database error",
      error: err.message,
    });
  }

  // JWT errors
  if (err.name === "JsonWebTokenError") {
    return res.status(401).json({
      message: "Invalid token",
      error: err.message,
    });
  }

  // Default error
  res.status(err.status || 500).json({
    message: err.message || "Internal Server Error",
    error: process.env.NODE_ENV === "development" ? err : {},
  });
};

// 404 Not Found Middleware
exports.notFound = (req, res) => {
  res.status(404).json({
    message: "Route not found",
    path: req.originalUrl,
  });
};
