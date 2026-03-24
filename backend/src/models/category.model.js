const pool = require("../config/db");

class Category {
  // Get all categories
  static async getAll() {
    const [rows] = await pool.query("SELECT * FROM categories");
    return rows;
  }

  // Get category by ID
  static async getById(categoryId) {
    const [rows] = await pool.query("SELECT * FROM categories WHERE category_id = ?", [categoryId]);
    return rows[0];
  }

  // Create new category
  static async create(categoryName) {
    const [result] = await pool.query("INSERT INTO categories (category_name) VALUES (?)", [
      categoryName,
    ]);
    return result.insertId;
  }

  // Update category
  static async update(categoryId, categoryName) {
    await pool.query("UPDATE categories SET category_name = ? WHERE category_id = ?", [
      categoryName,
      categoryId,
    ]);
    return true;
  }

  // Delete category
  static async delete(categoryId) {
    await pool.query("DELETE FROM categories WHERE category_id = ?", [categoryId]);
    return true;
  }
}

module.exports = Category;
