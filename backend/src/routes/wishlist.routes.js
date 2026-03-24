const express = require("express");
const router = express.Router();
const wishlistController = require("../controllers/wishlist.controller");
const authMiddleware = require("../middleware/auth.middleware");

// Protected routes
router.get("/user/:userId", authMiddleware.verifyToken, wishlistController.getUserWishlist);
router.get("/user/:userId/count", authMiddleware.verifyToken, wishlistController.getWishlistCount);
router.get("/user/:userId/product/:productId", authMiddleware.verifyToken, wishlistController.isProductInWishlist);

// Add to wishlist
router.post("/", authMiddleware.verifyToken, wishlistController.addToWishlist);

// Remove from wishlist
router.delete("/:wishlistId", authMiddleware.verifyToken, wishlistController.removeFromWishlist);
router.delete("/user/:userId/product/:productId", authMiddleware.verifyToken, wishlistController.removeFromWishlistByProduct);

module.exports = router;
