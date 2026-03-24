const express = require("express");
const router = express.Router();
const categoryController = require("../controllers/category.controller");
const authMiddleware = require("../middleware/auth.middleware");

// Public routes
router.get("/", categoryController.getAllCategories);
router.get("/:categoryId", categoryController.getCategoryById);

// Protected routes (admin only)
router.post("/", authMiddleware.verifyToken, categoryController.createCategory);
router.put("/:categoryId", authMiddleware.verifyToken, categoryController.updateCategory);
router.delete("/:categoryId", authMiddleware.verifyToken, categoryController.deleteCategory);

module.exports = router;
