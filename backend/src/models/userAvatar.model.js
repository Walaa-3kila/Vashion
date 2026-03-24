const pool = require("../config/db");

class UserAvatar {
  // Get all user avatars
  static async getAll() {
    const [rows] = await pool.query(
      `SELECT ua.*, a.avatar_name, a.file_url, a.body_type 
       FROM user_avatars ua 
       LEFT JOIN avatars a ON ua.avatar_id = a.avatar_id`
    );
    return rows;
  }

  // Get user avatar by ID
  static async getById(userAvatarId) {
    const [rows] = await pool.query(
      `SELECT ua.*, a.avatar_name, a.file_url, a.body_type 
       FROM user_avatars ua 
       LEFT JOIN avatars a ON ua.avatar_id = a.avatar_id 
       WHERE ua.user_avatar_id = ?`,
      [userAvatarId]
    );
    return rows[0];
  }

  // Get avatars by user ID
  static async getByUserId(userId) {
    const [rows] = await pool.query(
      `SELECT ua.*, a.avatar_name, a.file_url, a.body_type 
       FROM user_avatars ua 
       LEFT JOIN avatars a ON ua.avatar_id = a.avatar_id 
       WHERE ua.user_id = ? 
       ORDER BY ua.created_at DESC`,
      [userId]
    );
    return rows;
  }

  // Get latest user avatar
  static async getLatestByUserId(userId) {
    const [rows] = await pool.query(
      `SELECT ua.*, a.avatar_name, a.file_url, a.body_type 
       FROM user_avatars ua 
       LEFT JOIN avatars a ON ua.avatar_id = a.avatar_id 
       WHERE ua.user_id = ? 
       ORDER BY ua.created_at DESC LIMIT 1`,
      [userId]
    );
    return rows[0];
  }

  // Create new user avatar
  static async create(userId, avatarId) {
    const [result] = await pool.query(
      `INSERT INTO user_avatars (user_id, avatar_id, created_at) 
       VALUES (?, ?, NOW())`,
      [userId, avatarId]
    );
    return result.insertId;
  }

  // Delete user avatar
  static async delete(userAvatarId) {
    await pool.query("DELETE FROM user_avatars WHERE user_avatar_id = ?", [userAvatarId]);
    return true;
  }

  // Delete all avatars for user
  static async deleteByUserId(userId) {
    await pool.query("DELETE FROM user_avatars WHERE user_id = ?", [userId]);
    return true;
  }
}

module.exports = UserAvatar;
