const pool = require("../config/db");

class Product {
  // Get all products
  static async getAll() {
    const [rows] = await pool.query(
      `SELECT p.*, c.category_name 
       FROM products p 
       LEFT JOIN categories c ON p.category_id = c.category_id`
    );
    return rows;
  }

  // Get product by ID
  static async getById(productId) {
    const [rows] = await pool.query(
      `SELECT p.*, c.category_name 
       FROM products p 
       LEFT JOIN categories c ON p.category_id = c.category_id 
       WHERE p.product_id = ?`,
      [productId]
    );
    return rows[0];
  }

  // Get products by category
  static async getByCategoryId(categoryId) {
    const [rows] = await pool.query(
      `SELECT p.*, c.category_name 
       FROM products p 
       LEFT JOIN categories c ON p.category_id = c.category_id 
       WHERE p.category_id = ?`,
      [categoryId]
    );
    return rows;
  }

  // Get smart-fit products
  static async getSmartFitProducts() {
    const [rows] = await pool.query(
      `SELECT p.*, c.category_name 
       FROM products p 
       LEFT JOIN categories c ON p.category_id = c.category_id 
       WHERE p.is_smart_fit = TRUE`
    );
    return rows;
  }

  // Create new product
  static async create(productName, description, price, categoryId, imageUrl, isSmartFit = false) {
    const [result] = await pool.query(
      `INSERT INTO products (product_name, description, price, category_id, image_url, is_smart_fit, created_at) 
       VALUES (?, ?, ?, ?, ?, ?, NOW())`,
      [productName, description, price, categoryId, imageUrl, isSmartFit]
    );
    return result.insertId;
  }

  // Update product
  static async update(productId, productName, description, price, categoryId, imageUrl, isSmartFit) {
    await pool.query(
      `UPDATE products 
       SET product_name = ?, description = ?, price = ?, category_id = ?, image_url = ?, is_smart_fit = ? 
       WHERE product_id = ?`,
      [productName, description, price, categoryId, imageUrl, isSmartFit, productId]
    );
    return true;
  }

  // Delete product
  static async delete(productId) {
    await pool.query("DELETE FROM products WHERE product_id = ?", [productId]);
    return true;
  }

  // Search products
  static async search(searchTerm) {
    const [rows] = await pool.query(
      `SELECT p.*, c.category_name 
       FROM products p 
       LEFT JOIN categories c ON p.category_id = c.category_id 
       WHERE p.product_name LIKE ? OR p.description LIKE ?`,
      [`%${searchTerm}%`, `%${searchTerm}%`]
    );
    return rows;
  }
}

module.exports = Product;
