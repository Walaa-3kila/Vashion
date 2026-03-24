const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");
const measurementController = require("../controllers/measurement.controller");
const authMiddleware = require("../middleware/auth.middleware");

// Configure multer for file upload
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, "../../uploads"));
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, "measurement-" + uniqueSuffix + path.extname(file.originalname));
  },
});

const upload = multer({
  storage: storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
  fileFilter: (req, file, cb) => {
    const allowedMimes = ["image/jpeg", "image/png", "image/jpg"];
    if (allowedMimes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error("Only JPEG and PNG images are allowed"));
    }
  },
});

// Public routes
router.get("/", measurementController.getAllMeasurements);

// Protected routes
router.get("/user/:userId", authMiddleware.verifyToken, measurementController.getUserMeasurements);
router.get("/user/:userId/latest", authMiddleware.verifyToken, measurementController.getLatestUserMeasurement);

// Add manual measurements
router.post("/user/:userId/manual", authMiddleware.verifyToken, measurementController.addManualMeasurements);

// Upload image for AI measurement extraction
router.post("/user/:userId/upload-image", authMiddleware.verifyToken, upload.single("image"), measurementController.uploadImageForMeasurements);

// Update measurement
router.put("/:measurementId", authMiddleware.verifyToken, measurementController.updateMeasurement);

// Delete measurement
router.delete("/:measurementId", authMiddleware.verifyToken, measurementController.deleteMeasurement);

module.exports = router;
