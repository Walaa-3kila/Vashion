const pool = require("../config/db");

class Avatar {
  // Get all avatars
  static async getAll() {
    const [rows] = await pool.query("SELECT * FROM avatars");
    return rows;
  }

  // Get avatar by ID
  static async getById(avatarId) {
    const [rows] = await pool.query("SELECT * FROM avatars WHERE avatar_id = ?", [avatarId]);
    return rows[0];
  }

  // Get avatars by body type
  static async getByBodyType(bodyType) {
    const [rows] = await pool.query("SELECT * FROM avatars WHERE body_type = ?", [bodyType]);
    return rows;
  }

  // Create new avatar
  static async create(avatarName, fileUrl, bodyType) {
    const [result] = await pool.query(
      `INSERT INTO avatars (avatar_name, file_url, body_type) 
       VALUES (?, ?, ?)`,
      [avatarName, fileUrl, bodyType]
    );
    return result.insertId;
  }

  // Update avatar
  static async update(avatarId, avatarName, fileUrl, bodyType) {
    await pool.query(
      `UPDATE avatars 
       SET avatar_name = ?, file_url = ?, body_type = ? 
       WHERE avatar_id = ?`,
      [avatarName, fileUrl, bodyType, avatarId]
    );
    return true;
  }

  // Delete avatar
  static async delete(avatarId) {
    await pool.query("DELETE FROM avatars WHERE avatar_id = ?", [avatarId]);
    return true;
  }
}

module.exports = Avatar;
