const express = require("express");
const router = express.Router();
const tryOnController = require("../controllers/tryOn.controller");
const authMiddleware = require("../middleware/auth.middleware");

// Public routes
router.get("/", tryOnController.getAllTryOnResults);

// Protected routes
router.get("/:tryOnId", authMiddleware.verifyToken, tryOnController.getTryOnResultById);
router.get("/user/:userId", authMiddleware.verifyToken, tryOnController.getUserTryOnResults);
router.get("/product/:productId", authMiddleware.verifyToken, tryOnController.getProductTryOnResults);
router.get("/user/:userId/product/:productId", authMiddleware.verifyToken, tryOnController.getUserProductTryOnHistory);

// Create try-on result
router.post("/", authMiddleware.verifyToken, tryOnController.createTryOnResult);

// Delete try-on result
router.delete("/:tryOnId", authMiddleware.verifyToken, tryOnController.deleteTryOnResult);

module.exports = router;
