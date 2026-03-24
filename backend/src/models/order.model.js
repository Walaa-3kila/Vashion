const pool = require("../config/db");

class Order {
  // Get all orders
  static async getAll() {
    const [rows] = await pool.query(
      `SELECT o.*, u.user_name, u.email 
       FROM orders o 
       LEFT JOIN users u ON o.user_id = u.user_id 
       ORDER BY o.created_at DESC`
    );
    return rows;
  }

  // Get order by ID
  static async getById(orderId) {
    const [rows] = await pool.query(
      `SELECT o.*, u.user_name, u.email 
       FROM orders o 
       LEFT JOIN users u ON o.user_id = u.user_id 
       WHERE o.order_id = ?`,
      [orderId]
    );
    return rows[0];
  }

  // Get orders by user ID
  static async getByUserId(userId) {
    const [rows] = await pool.query(
      `SELECT o.*, u.user_name, u.email 
       FROM orders o 
       LEFT JOIN users u ON o.user_id = u.user_id 
       WHERE o.user_id = ? 
       ORDER BY o.created_at DESC`,
      [userId]
    );
    return rows;
  }

  // Create new order
  static async create(userId, totalPrice, status = "pending") {
    const [result] = await pool.query(
      `INSERT INTO orders (user_id, total_price, status, created_at) 
       VALUES (?, ?, ?, NOW())`,
      [userId, totalPrice, status]
    );
    return result.insertId;
  }

  // Update order status
  static async updateStatus(orderId, status) {
    await pool.query("UPDATE orders SET status = ? WHERE order_id = ?", [status, orderId]);
    return true;
  }

  // Update order total price
  static async updateTotalPrice(orderId, totalPrice) {
    await pool.query("UPDATE orders SET total_price = ? WHERE order_id = ?", [totalPrice, orderId]);
    return true;
  }

  // Delete order
  static async delete(orderId) {
    await pool.query("DELETE FROM orders WHERE order_id = ?", [orderId]);
    return true;
  }

  // Get orders with items
  static async getOrderWithItems(orderId) {
    const [rows] = await pool.query(
      `SELECT o.*, oi.order_item_id, oi.product_id, oi.quantity, p.product_name, p.price 
       FROM orders o 
       LEFT JOIN order_items oi ON o.order_id = oi.order_id 
       LEFT JOIN products p ON oi.product_id = p.product_id 
       WHERE o.order_id = ?`,
      [orderId]
    );
    return rows;
  }
}

module.exports = Order;
