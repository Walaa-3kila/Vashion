const Measurement = require("../models/measurement.model");
const Avatar = require("../models/avatar.model");
const UserAvatar = require("../models/userAvatar.model");
const User = require("../models/user.model");

class AvatarService {
  // Generate avatar based on measurements
  // This will be called after we get measurements (either manual or from AI)
  static async generateAvatarFromMeasurements(userId, height, chest, waist, hips) {
    try {
      // Determine body type based on measurements
      const bodyType = this.determineBodyType(height, chest, waist, hips);

      // Get available avatars for this body type
      const availableAvatars = await Avatar.getByBodyType(bodyType);

      if (availableAvatars.length === 0) {
        throw new Error(`No avatars available for body type: ${bodyType}`);
      }

      // For now, select the first available avatar
      // In a real system, you might want to select the best matching one
      const selectedAvatar = availableAvatars[0];

      // Create user avatar association
      const userAvatarId = await UserAvatar.create(userId, selectedAvatar.avatar_id);

      return {
        userAvatarId,
        avatarId: selectedAvatar.avatar_id,
        avatarName: selectedAvatar.avatar_name,
        fileUrl: selectedAvatar.file_url,
        bodyType: selectedAvatar.body_type,
      };
    } catch (error) {
      throw new Error(`Failed to generate avatar: ${error.message}`);
    }
  }

  // Determine body type based on measurements
  static determineBodyType(height, chest, waist, hips) {
    // Simple body type determination logic
    // This can be enhanced based on more sophisticated calculations

    const waistHipRatio = waist / hips;
    const shoulderWaistRatio = chest / waist;

    if (shoulderWaistRatio > 1.15) {
      return "athletic"; // More shoulder than waist
    } else if (waistHipRatio > 0.85) {
      return "apple"; // More waist
    } else if (waistHipRatio < 0.75) {
      return "pear"; // More hips
    } else {
      return "hourglass"; // Balanced
    }
  }

  // Get user's current avatar
  static async getUserAvatar(userId) {
    try {
      const userAvatar = await UserAvatar.getLatestByUserId(userId);
      return userAvatar;
    } catch (error) {
      throw new Error(`Failed to get user avatar: ${error.message}`);
    }
  }

  // Get all user avatars
  static async getUserAvatars(userId) {
    try {
      const userAvatars = await UserAvatar.getByUserId(userId);
      return userAvatars;
    } catch (error) {
      throw new Error(`Failed to get user avatars: ${error.message}`);
    }
  }

  // Update user avatar to a different one
  static async switchUserAvatar(userId, avatarId) {
    try {
      // Verify avatar exists
      const avatar = await Avatar.getById(avatarId);
      if (!avatar) {
        throw new Error(`Avatar with ID ${avatarId} not found`);
      }

      // Create new user avatar association
      const userAvatarId = await UserAvatar.create(userId, avatarId);

      return {
        userAvatarId,
        avatarId: avatar.avatar_id,
        avatarName: avatar.avatar_name,
        fileUrl: avatar.file_url,
        bodyType: avatar.body_type,
      };
    } catch (error) {
      throw new Error(`Failed to switch avatar: ${error.message}`);
    }
  }

  // Create a new avatar (Admin function)
  static async createAvatar(avatarName, fileUrl, bodyType) {
    try {
      const avatarId = await Avatar.create(avatarName, fileUrl, bodyType);
      return {
        avatarId,
        avatarName,
        fileUrl,
        bodyType,
      };
    } catch (error) {
      throw new Error(`Failed to create avatar: ${error.message}`);
    }
  }

  // Get all available avatars
  static async getAllAvatars() {
    try {
      const avatars = await Avatar.getAll();
      return avatars;
    } catch (error) {
      throw new Error(`Failed to get avatars: ${error.message}`);
    }
  }

  // Get avatars by body type
  static async getAvatarsByBodyType(bodyType) {
    try {
      const avatars = await Avatar.getByBodyType(bodyType);
      return avatars;
    } catch (error) {
      throw new Error(`Failed to get avatars: ${error.message}`);
    }
  }
}

module.exports = AvatarService;
