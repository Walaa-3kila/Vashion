const TryOn = require("../models/tryOn.model");
const Product = require("../models/product.model");
const Avatar = require("../models/avatar.model");
const User = require("../models/user.model");

// Get all try-on results
exports.getAllTryOnResults = async (req, res) => {
  try {
    const results = await TryOn.getAll();
    res.status(200).json(results);
  } catch (error) {
    res.status(500).json({ message: "Error fetching try-on results", error: error.message });
  }
};

// Get try-on result by ID
exports.getTryOnResultById = async (req, res) => {
  try {
    const { tryOnId } = req.params;
    const result = await TryOn.getById(tryOnId);

    if (!result) {
      return res.status(404).json({ message: "Try-on result not found" });
    }

    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ message: "Error fetching try-on result", error: error.message });
  }
};

// Get user's try-on results
exports.getUserTryOnResults = async (req, res) => {
  try {
    const { userId } = req.params;
    const results = await TryOn.getByUserId(userId);
    res.status(200).json(results);
  } catch (error) {
    res.status(500).json({ message: "Error fetching user try-on results", error: error.message });
  }
};

// Get product try-on results
exports.getProductTryOnResults = async (req, res) => {
  try {
    const { productId } = req.params;
    const results = await TryOn.getByProductId(productId);
    res.status(200).json(results);
  } catch (error) {
    res.status(500).json({ message: "Error fetching product try-on results", error: error.message });
  }
};

// Create try-on result
exports.createTryOnResult = async (req, res) => {
  try {
    const { userId, productId, avatarId, resultUrl } = req.body;

    // Validation
    if (!userId || !productId || !avatarId || !resultUrl) {
      return res.status(400).json({ message: "User ID, Product ID, Avatar ID, and Result URL are required" });
    }

    // Verify user exists
    const user = await User.getById(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Verify product exists
    const product = await Product.getById(productId);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    // Verify avatar exists
    const avatar = await Avatar.getById(avatarId);
    if (!avatar) {
      return res.status(404).json({ message: "Avatar not found" });
    }

    const tryOnId = await TryOn.create(userId, productId, avatarId, resultUrl);

    res.status(201).json({
      message: "Try-on result created successfully",
      tryOnId,
    });
  } catch (error) {
    res.status(500).json({ message: "Error creating try-on result", error: error.message });
  }
};

// Delete try-on result
exports.deleteTryOnResult = async (req, res) => {
  try {
    const { tryOnId } = req.params;

    const result = await TryOn.getById(tryOnId);
    if (!result) {
      return res.status(404).json({ message: "Try-on result not found" });
    }

    await TryOn.delete(tryOnId);

    res.status(200).json({ message: "Try-on result deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting try-on result", error: error.message });
  }
};

// Get user's try-on history for specific product
exports.getUserProductTryOnHistory = async (req, res) => {
  try {
    const { userId, productId } = req.params;
    const history = await TryOn.getUserProductTryOnHistory(userId, productId);
    res.status(200).json(history);
  } catch (error) {
    res.status(500).json({ message: "Error fetching try-on history", error: error.message });
  }
};
