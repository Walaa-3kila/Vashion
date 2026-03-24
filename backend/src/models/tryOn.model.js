const pool = require("../config/db");

class TryOn {
  // Get all try-on results
  static async getAll() {
    const [rows] = await pool.query(
      `SELECT tr.*, u.user_name, p.product_name, a.avatar_name 
       FROM try_on_results tr 
       LEFT JOIN users u ON tr.user_id = u.user_id 
       LEFT JOIN products p ON tr.product_id = p.product_id 
       LEFT JOIN avatars a ON tr.avatar_id = a.avatar_id 
       ORDER BY tr.created_at DESC`
    );
    return rows;
  }

  // Get try-on result by ID
  static async getById(tryOnId) {
    const [rows] = await pool.query(
      `SELECT tr.*, u.user_name, p.product_name, p.image_url, a.avatar_name, a.file_url 
       FROM try_on_results tr 
       LEFT JOIN users u ON tr.user_id = u.user_id 
       LEFT JOIN products p ON tr.product_id = p.product_id 
       LEFT JOIN avatars a ON tr.avatar_id = a.avatar_id 
       WHERE tr.try_on_result_id = ?`,
      [tryOnId]
    );
    return rows[0];
  }

  // Get try-on results by user
  static async getByUserId(userId) {
    const [rows] = await pool.query(
      `SELECT tr.*, p.product_name, p.image_url, a.avatar_name, a.file_url 
       FROM try_on_results tr 
       LEFT JOIN products p ON tr.product_id = p.product_id 
       LEFT JOIN avatars a ON tr.avatar_id = a.avatar_id 
       WHERE tr.user_id = ? 
       ORDER BY tr.created_at DESC`,
      [userId]
    );
    return rows;
  }

  // Get try-on results by product
  static async getByProductId(productId) {
    const [rows] = await pool.query(
      `SELECT tr.*, u.user_name, a.avatar_name 
       FROM try_on_results tr 
       LEFT JOIN users u ON tr.user_id = u.user_id 
       LEFT JOIN avatars a ON tr.avatar_id = a.avatar_id 
       WHERE tr.product_id = ? 
       ORDER BY tr.created_at DESC`,
      [productId]
    );
    return rows;
  }

  // Create new try-on result
  static async create(userId, productId, avatarId, resultUrl) {
    const [result] = await pool.query(
      `INSERT INTO try_on_results (user_id, product_id, avatar_id, result_url, created_at) 
       VALUES (?, ?, ?, ?, NOW())`,
      [userId, productId, avatarId, resultUrl]
    );
    return result.insertId;
  }

  // Delete try-on result
  static async delete(tryOnId) {
    await pool.query("DELETE FROM try_on_results WHERE try_on_result_id = ?", [tryOnId]);
    return true;
  }

  // Delete by user
  static async deleteByUserId(userId) {
    await pool.query("DELETE FROM try_on_results WHERE user_id = ?", [userId]);
    return true;
  }

  // Get user's try-on history for specific product
  static async getUserProductTryOnHistory(userId, productId) {
    const [rows] = await pool.query(
      `SELECT tr.* FROM try_on_results tr 
       WHERE tr.user_id = ? AND tr.product_id = ? 
       ORDER BY tr.created_at DESC`,
      [userId, productId]
    );
    return rows;
  }
}

module.exports = TryOn;
