const express = require("express");
const router = express.Router();
const orderController = require("../controllers/order.controller");
const authMiddleware = require("../middleware/auth.middleware");

// Public routes
router.get("/", authMiddleware.verifyToken, orderController.getAllOrders);

// Protected routes
router.get("/:orderId", authMiddleware.verifyToken, orderController.getOrderById);
router.get("/user/:userId", authMiddleware.verifyToken, orderController.getUserOrders);

// Create order
router.post("/", authMiddleware.verifyToken, orderController.createOrder);

// Update order status
router.put("/:orderId/status", authMiddleware.verifyToken, orderController.updateOrderStatus);

// Add item to order
router.post("/:orderId/items", authMiddleware.verifyToken, orderController.addOrderItem);

// Remove item from order
router.delete("/:orderId/items/:orderItemId", authMiddleware.verifyToken, orderController.removeOrderItem);

// Delete order
router.delete("/:orderId", authMiddleware.verifyToken, orderController.deleteOrder);

module.exports = router;
