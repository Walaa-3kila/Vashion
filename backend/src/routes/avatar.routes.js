const express = require("express");
const router = express.Router();
const avatarController = require("../controllers/avatar.controller");
const authMiddleware = require("../middleware/auth.middleware");

// Public routes
router.get("/", avatarController.getAllAvatars);
router.get("/body-type/:bodyType", avatarController.getAvatarsByBodyType);
router.get("/:avatarId", avatarController.getAvatarById);

// Protected routes
// User avatars
router.get("/user/:userId", authMiddleware.verifyToken, avatarController.getUserAvatars);
router.get("/user/:userId/latest", authMiddleware.verifyToken, avatarController.getUserLatestAvatar);

// Generate avatar from measurements
router.post("/user/:userId/generate", authMiddleware.verifyToken, avatarController.generateAvatarFromMeasurements);

// Assign avatar to user
router.post("/user/assign", authMiddleware.verifyToken, avatarController.assignAvatarToUser);

// Admin routes
router.post("/", authMiddleware.verifyToken, avatarController.createAvatar);
router.put("/:avatarId", authMiddleware.verifyToken, avatarController.updateAvatar);
router.delete("/:avatarId", authMiddleware.verifyToken, avatarController.deleteAvatar);
router.delete("/user-avatar/:userAvatarId", authMiddleware.verifyToken, avatarController.deleteUserAvatar);

module.exports = router;
