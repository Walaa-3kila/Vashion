const Avatar = require("../models/avatar.model");
const UserAvatar = require("../models/userAvatar.model");
const Measurement = require("../models/measurement.model");

// Get all avatars
exports.getAllAvatars = async (req, res) => {
  try {
    const avatars = await Avatar.getAll();
    res.status(200).json(avatars);
  } catch (error) {
    res.status(500).json({ message: "Error fetching avatars", error: error.message });
  }
};

// Get avatar by ID
exports.getAvatarById = async (req, res) => {
  try {
    const { avatarId } = req.params;
    const avatar = await Avatar.getById(avatarId);

    if (!avatar) {
      return res.status(404).json({ message: "Avatar not found" });
    }

    res.status(200).json(avatar);
  } catch (error) {
    res.status(500).json({ message: "Error fetching avatar", error: error.message });
  }
};

// Get avatars by body type
exports.getAvatarsByBodyType = async (req, res) => {
  try {
    const { bodyType } = req.params;
    const avatars = await Avatar.getByBodyType(bodyType);
    res.status(200).json(avatars);
  } catch (error) {
    res.status(500).json({ message: "Error fetching avatars", error: error.message });
  }
};

// Create avatar
exports.createAvatar = async (req, res) => {
  try {
    const { avatarName, fileUrl, bodyType } = req.body;

    if (!avatarName || !fileUrl || !bodyType) {
      return res.status(400).json({ message: "Avatar name, file URL, and body type are required" });
    }

    const avatarId = await Avatar.create(avatarName, fileUrl, bodyType);

    res.status(201).json({
      message: "Avatar created successfully",
      avatarId,
    });
  } catch (error) {
    res.status(500).json({ message: "Error creating avatar", error: error.message });
  }
};

// Generate avatar from measurements
exports.generateAvatarFromMeasurements = async (req, res) => {
  try {
    const { userId } = req.params;

    // Get latest measurement
    const measurement = await Measurement.getLatestByUserId(userId);
    if (!measurement) {
      return res.status(404).json({ message: "No measurements found for this user" });
    }

    // Determine body type based on measurements (simple logic)
    let bodyType = "regular";
    const waistToHip = measurement.waist / measurement.hips;
    const chestToWaist = measurement.chest / measurement.waist;

    if (waistToHip > 0.9) {
      bodyType = "pear";
    } else if (chestToWaist > 1.05) {
      bodyType = "apple";
    } else if (Math.abs(measurement.chest - measurement.hips) < 5) {
      bodyType = "hourglass";
    }

    // Create avatar in DB
    const avatarName = `${userId}_${new Date().getTime()}`;
    const fileUrl = `/avatars/${avatarName}.obj`; // Placeholder for actual avatar file

    const avatarId = await Avatar.create(avatarName, fileUrl, bodyType);

    // Assign avatar to user
    const userAvatarId = await UserAvatar.create(userId, avatarId);

    res.status(201).json({
      message: "Avatar generated successfully",
      avatarId,
      userAvatarId,
      bodyType,
      fileUrl,
    });
  } catch (error) {
    res.status(500).json({ message: "Error generating avatar", error: error.message });
  }
};

// Get user's avatars
exports.getUserAvatars = async (req, res) => {
  try {
    const { userId } = req.params;
    const avatars = await UserAvatar.getByUserId(userId);
    res.status(200).json(avatars);
  } catch (error) {
    res.status(500).json({ message: "Error fetching user avatars", error: error.message });
  }
};

// Get user's latest avatar
exports.getUserLatestAvatar = async (req, res) => {
  try {
    const { userId } = req.params;
    const avatar = await UserAvatar.getLatestByUserId(userId);

    if (!avatar) {
      return res.status(404).json({ message: "No avatar found for this user" });
    }

    res.status(200).json(avatar);
  } catch (error) {
    res.status(500).json({ message: "Error fetching avatar", error: error.message });
  }
};

// Assign avatar to user
exports.assignAvatarToUser = async (req, res) => {
  try {
    const { userId, avatarId } = req.body;

    if (!userId || !avatarId) {
      return res.status(400).json({ message: "User ID and Avatar ID are required" });
    }

    const userAvatarId = await UserAvatar.create(userId, avatarId);

    res.status(201).json({
      message: "Avatar assigned to user successfully",
      userAvatarId,
    });
  } catch (error) {
    res.status(500).json({ message: "Error assigning avatar", error: error.message });
  }
};

// Update avatar
exports.updateAvatar = async (req, res) => {
  try {
    const { avatarId } = req.params;
    const { avatarName, fileUrl, bodyType } = req.body;

    const avatar = await Avatar.getById(avatarId);
    if (!avatar) {
      return res.status(404).json({ message: "Avatar not found" });
    }

    await Avatar.update(avatarId, avatarName || avatar.avatar_name, fileUrl || avatar.file_url, bodyType || avatar.body_type);

    res.status(200).json({ message: "Avatar updated successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error updating avatar", error: error.message });
  }
};

// Delete avatar
exports.deleteAvatar = async (req, res) => {
  try {
    const { avatarId } = req.params;

    const avatar = await Avatar.getById(avatarId);
    if (!avatar) {
      return res.status(404).json({ message: "Avatar not found" });
    }

    await Avatar.delete(avatarId);

    res.status(200).json({ message: "Avatar deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting avatar", error: error.message });
  }
};

// Delete user avatar
exports.deleteUserAvatar = async (req, res) => {
  try {
    const { userAvatarId } = req.params;

    await UserAvatar.delete(userAvatarId);

    res.status(200).json({ message: "User avatar deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting user avatar", error: error.message });
  }
};
