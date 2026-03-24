const pool = require("../config/db");

class Wishlist {
  // Get all wishlist items
  static async getAll() {
    const [rows] = await pool.query(
      `SELECT w.*, u.user_name, p.product_name, p.price, p.image_url 
       FROM wishlist w 
       LEFT JOIN users u ON w.user_id = u.user_id 
       LEFT JOIN products p ON w.product_id = p.product_id`
    );
    return rows;
  }

  // Get wishlist by user ID
  static async getByUserId(userId) {
    const [rows] = await pool.query(
      `SELECT w.*, p.product_name, p.price, p.image_url, p.description, c.category_name 
       FROM wishlist w 
       LEFT JOIN products p ON w.product_id = p.product_id 
       LEFT JOIN categories c ON p.category_id = c.category_id 
       WHERE w.user_id = ?`,
      [userId]
    );
    return rows;
  }

  // Check if product in wishlist
  static async isInWishlist(userId, productId) {
    const [rows] = await pool.query(
      "SELECT * FROM wishlist WHERE user_id = ? AND product_id = ?",
      [userId, productId]
    );
    return rows.length > 0;
  }

  // Add to wishlist
  static async add(userId, productId) {
    const [result] = await pool.query(
      "INSERT INTO wishlist (user_id, product_id) VALUES (?, ?)",
      [userId, productId]
    );
    return result.insertId;
  }

  // Remove from wishlist
  static async remove(wishlistId) {
    await pool.query("DELETE FROM wishlist WHERE wishlist_id = ?", [wishlistId]);
    return true;
  }

  // Remove by user and product
  static async removeByUserAndProduct(userId, productId) {
    await pool.query("DELETE FROM wishlist WHERE user_id = ? AND product_id = ?", [userId, productId]);
    return true;
  }

  // Get wishlist count for user
  static async getCountByUserId(userId) {
    const [rows] = await pool.query("SELECT COUNT(*) as count FROM wishlist WHERE user_id = ?", [userId]);
    return rows[0].count;
  }
}

module.exports = Wishlist;
