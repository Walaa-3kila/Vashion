const express = require("express");
const router = express.Router();
const productController = require("../controllers/product.controller");
const authMiddleware = require("../middleware/auth.middleware");

// Public routes
router.get("/", productController.getAllProducts);
router.get("/search", productController.searchProducts);
router.get("/smart-fit", productController.getSmartFitProducts);
router.get("/category/:categoryId", productController.getProductsByCategory);
router.get("/:productId", productController.getProductById);

// Protected routes (admin only)
router.post("/", authMiddleware.verifyToken, productController.createProduct);
router.put("/:productId", authMiddleware.verifyToken, productController.updateProduct);
router.delete("/:productId", authMiddleware.verifyToken, productController.deleteProduct);

module.exports = router;
