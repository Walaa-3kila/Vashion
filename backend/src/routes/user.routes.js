const express = require("express");
const router = express.Router();
const userController = require("../controllers/user.controller");
const authMiddleware = require("../middleware/auth.middleware");

// Public routes
router.post("/register", userController.register);
router.post("/login", userController.login);

// Protected routes
router.get("/", authMiddleware.verifyToken, userController.getAllUsers);
router.get("/:userId", authMiddleware.verifyToken, userController.getUserById);
router.put("/:userId", authMiddleware.verifyToken, userController.updateUser);
router.delete("/:userId", authMiddleware.verifyToken, userController.deleteUser);

module.exports = router;
