const pool = require("../config/db");

class Measurement {
  // Get all measurements
  static async getAll() {
    const [rows] = await pool.query("SELECT * FROM measurements");
    return rows;
  }

  // Get measurement by ID
  static async getById(measurementId) {
    const [rows] = await pool.query("SELECT * FROM measurements WHERE measurement_id = ?", [
      measurementId,
    ]);
    return rows[0];
  }

  // Get measurements by user
  static async getByUserId(userId) {
    const [rows] = await pool.query("SELECT * FROM measurements WHERE user_id = ? ORDER BY created_at DESC", [userId]);
    return rows;
  }

  // Get latest measurement for user
  static async getLatestByUserId(userId) {
    const [rows] = await pool.query(
      "SELECT * FROM measurements WHERE user_id = ? ORDER BY created_at DESC LIMIT 1",
      [userId]
    );
    return rows[0];
  }

  // Create new measurement
  static async create(userId, height, weight, chest, waist, hips, source = "manual") {
    const [result] = await pool.query(
      `INSERT INTO measurements (user_id, height, weight, chest, waist, hips, source, created_at) 
       VALUES (?, ?, ?, ?, ?, ?, ?, NOW())`,
      [userId, height, weight, chest, waist, hips, source]
    );
    return result.insertId;
  }

  // Update measurement
  static async update(measurementId, height, weight, chest, waist, hips) {
    await pool.query(
      `UPDATE measurements 
       SET height = ?, weight = ?, chest = ?, waist = ?, hips = ? 
       WHERE measurement_id = ?`,
      [height, weight, chest, waist, hips, measurementId]
    );
    return true;
  }

  // Delete measurement
  static async delete(measurementId) {
    await pool.query("DELETE FROM measurements WHERE measurement_id = ?", [measurementId]);
    return true;
  }
}

module.exports = Measurement;
