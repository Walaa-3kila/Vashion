const Wishlist = require("../models/wishlist.model");
const Product = require("../models/product.model");

// Get user wishlist
exports.getUserWishlist = async (req, res) => {
  try {
    const { userId } = req.params;
    const wishlist = await Wishlist.getByUserId(userId);
    res.status(200).json(wishlist);
  } catch (error) {
    res.status(500).json({ message: "Error fetching wishlist", error: error.message });
  }
};

// Check if product in wishlist
exports.isProductInWishlist = async (req, res) => {
  try {
    const { userId, productId } = req.params;
    const isInWishlist = await Wishlist.isInWishlist(userId, productId);
    res.status(200).json({ isInWishlist });
  } catch (error) {
    res.status(500).json({ message: "Error checking wishlist", error: error.message });
  }
};

// Add product to wishlist
exports.addToWishlist = async (req, res) => {
  try {
    const { userId, productId } = req.body;

    if (!userId || !productId) {
      return res.status(400).json({ message: "User ID and Product ID are required" });
    }

    // Check if product exists
    const product = await Product.getById(productId);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    // Check if already in wishlist
    const isInWishlist = await Wishlist.isInWishlist(userId, productId);
    if (isInWishlist) {
      return res.status(400).json({ message: "Product already in wishlist" });
    }

    const wishlistId = await Wishlist.add(userId, productId);

    res.status(201).json({
      message: "Product added to wishlist successfully",
      wishlistId,
    });
  } catch (error) {
    res.status(500).json({ message: "Error adding to wishlist", error: error.message });
  }
};

// Remove product from wishlist
exports.removeFromWishlist = async (req, res) => {
  try {
    const { wishlistId } = req.params;

    await Wishlist.remove(wishlistId);

    res.status(200).json({ message: "Product removed from wishlist successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error removing from wishlist", error: error.message });
  }
};

// Remove by user and product
exports.removeFromWishlistByProduct = async (req, res) => {
  try {
    const { userId, productId } = req.params;

    await Wishlist.removeByUserAndProduct(userId, productId);

    res.status(200).json({ message: "Product removed from wishlist successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error removing from wishlist", error: error.message });
  }
};

// Get wishlist count
exports.getWishlistCount = async (req, res) => {
  try {
    const { userId } = req.params;
    const count = await Wishlist.getCountByUserId(userId);
    res.status(200).json({ count });
  } catch (error) {
    res.status(500).json({ message: "Error fetching wishlist count", error: error.message });
  }
};
