const pool = require("../config/db");

class User {
  // Get all users
  static async getAll() {
    const [rows] = await pool.query("SELECT * FROM users");
    return rows;
  }

  // Get user by ID
  static async getById(userId) {
    const [rows] = await pool.query("SELECT * FROM users WHERE user_id = ?", [userId]);
    return rows[0];
  }

  // Get user by email
  static async getByEmail(email) {
    const [rows] = await pool.query("SELECT * FROM users WHERE email = ?", [email]);
    return rows[0];
  }

  // Create new user
  static async create(userName, email, password) {
    const [result] = await pool.query(
      "INSERT INTO users (user_name, email, password) VALUES (?, ?, ?)",
      [userName, email, password]
    );
    return result.insertId;
  }

  // Update user
  static async update(userId, userName, email) {
    await pool.query("UPDATE users SET user_name = ?, email = ? WHERE user_id = ?", [
      userName,
      email,
      userId,
    ]);
    return true;
  }

  // Delete user
  static async delete(userId) {
    await pool.query("DELETE FROM users WHERE user_id = ?", [userId]);
    return true;
  }
}

module.exports = User;
