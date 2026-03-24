const pool = require("../config/db");

class OrderItem {
  // Get order items by order ID
  static async getByOrderId(orderId) {
    const [rows] = await pool.query(
      `SELECT oi.*, p.product_name, p.price, p.image_url 
       FROM order_items oi 
       LEFT JOIN products p ON oi.product_id = p.product_id 
       WHERE oi.order_id = ?`,
      [orderId]
    );
    return rows;
  }

  // Get order item by ID
  static async getById(orderItemId) {
    const [rows] = await pool.query(
      `SELECT oi.*, p.product_name, p.price 
       FROM order_items oi 
       LEFT JOIN products p ON oi.product_id = p.product_id 
       WHERE oi.order_item_id = ?`,
      [orderItemId]
    );
    return rows[0];
  }

  // Create new order item
  static async create(orderId, productId, quantity) {
    const [result] = await pool.query(
      `INSERT INTO order_items (order_id, product_id, quantity) 
       VALUES (?, ?, ?)`,
      [orderId, productId, quantity]
    );
    return result.insertId;
  }

  // Update order item quantity
  static async updateQuantity(orderItemId, quantity) {
    await pool.query("UPDATE order_items SET quantity = ? WHERE order_item_id = ?", [quantity, orderItemId]);
    return true;
  }

  // Delete order item
  static async delete(orderItemId) {
    await pool.query("DELETE FROM order_items WHERE order_item_id = ?", [orderItemId]);
    return true;
  }

  // Delete all items in order
  static async deleteByOrderId(orderId) {
    await pool.query("DELETE FROM order_items WHERE order_id = ?", [orderId]);
    return true;
  }
}

module.exports = OrderItem;
