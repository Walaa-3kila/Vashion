const axios = require("axios");

// Helper function to validate email
exports.validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

// Helper function to validate password
exports.validatePassword = (password) => {
  // Minimum 6 characters
  return password && password.length >= 6;
};

// Helper function to generate unique filename
exports.generateUniqueFilename = (originalname) => {
  const timestamp = Date.now();
  const random = Math.round(Math.random() * 1e9);
  const ext = originalname.split(".").pop();
  return `file-${timestamp}-${random}.${ext}`;
};

// Helper function for API response
exports.sendResponse = (res, status, message, data = null) => {
  const response = {
    message,
  };

  if (data) {
    response.data = data;
  }

  res.status(status).json(response);
};

// Helper function for error response
exports.sendError = (res, status, message, error = null) => {
  const response = {
    message,
  };

  if (error && process.env.NODE_ENV === "development") {
    response.error = error;
  }

  res.status(status).json(response);
};

// Helper function to calculate pagination
exports.calculatePagination = (page = 1, limit = 10) => {
  const offset = (page - 1) * limit;
  return { page, limit, offset };
};

// Helper function to get file extension
exports.getFileExtension = (filename) => {
  return filename.slice(((filename.lastIndexOf(".") - 1) >>> 0) + 2);
};

// Helper function to check if file is image
exports.isImageFile = (filename) => {
  const imageExtensions = ["jpg", "jpeg", "png", "gif", "webp"];
  const ext = exports.getFileExtension(filename).toLowerCase();
  return imageExtensions.includes(ext);
};
