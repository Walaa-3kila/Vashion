const Measurement = require("../models/measurement.model");
const aiService = require("../services/ai.service");
const path = require("path");

// Get all measurements
exports.getAllMeasurements = async (req, res) => {
  try {
    const measurements = await Measurement.getAll();
    res.status(200).json(measurements);
  } catch (error) {
    res.status(500).json({ message: "Error fetching measurements", error: error.message });
  }
};

// Get user measurements
exports.getUserMeasurements = async (req, res) => {
  try {
    const { userId } = req.params;
    const measurements = await Measurement.getByUserId(userId);
    res.status(200).json(measurements);
  } catch (error) {
    res.status(500).json({ message: "Error fetching measurements", error: error.message });
  }
};

// Get latest user measurement
exports.getLatestUserMeasurement = async (req, res) => {
  try {
    const { userId } = req.params;
    const measurement = await Measurement.getLatestByUserId(userId);

    if (!measurement) {
      return res.status(404).json({ message: "No measurements found for this user" });
    }

    res.status(200).json(measurement);
  } catch (error) {
    res.status(500).json({ message: "Error fetching measurement", error: error.message });
  }
};

// Add manual measurements
exports.addManualMeasurements = async (req, res) => {
  try {
    const { userId } = req.params;
    const { height, weight, chest, waist, hips } = req.body;

    // Validation
    if (!height || !weight || !chest || !waist || !hips) {
      return res.status(400).json({ message: "All measurements are required" });
    }

    const measurementId = await Measurement.create(userId, height, weight, chest, waist, hips, "manual");

    res.status(201).json({
      message: "Measurements added successfully",
      measurementId,
    });
  } catch (error) {
    res.status(500).json({ message: "Error adding measurements", error: error.message });
  }
};

// Upload image and extract measurements from AI
exports.uploadImageForMeasurements = async (req, res) => {
  try {
    const { userId } = req.params;

    if (!req.file) {
      return res.status(400).json({ message: "No image file provided" });
    }

    const filePath = req.file.path;

    // Call AI service to extract measurements
    const measurements = await aiService.getMeasurementsFromImage(filePath);

    if (!measurements) {
      return res.status(400).json({ message: "Failed to extract measurements from image" });
    }

    // Save measurements to database
    const measurementId = await Measurement.create(
      userId,
      measurements.height,
      measurements.weight,
      measurements.chest,
      measurements.waist,
      measurements.hips,
      "image"
    );

    res.status(201).json({
      message: "Measurements extracted and saved successfully",
      measurementId,
      measurements,
    });
  } catch (error) {
    res.status(500).json({ message: "Error processing image", error: error.message });
  }
};

// Update measurement
exports.updateMeasurement = async (req, res) => {
  try {
    const { measurementId } = req.params;
    const { height, weight, chest, waist, hips } = req.body;

    await Measurement.update(measurementId, height, weight, chest, waist, hips);

    res.status(200).json({ message: "Measurement updated successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error updating measurement", error: error.message });
  }
};

// Delete measurement
exports.deleteMeasurement = async (req, res) => {
  try {
    const { measurementId } = req.params;

    await Measurement.delete(measurementId);

    res.status(200).json({ message: "Measurement deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting measurement", error: error.message });
  }
};
