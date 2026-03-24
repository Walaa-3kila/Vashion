const axios = require("axios");
const FormData = require("form-data");
const fs = require("fs");

// Service to communicate with AI for measurements from image
class AIService {
  constructor() {
    this.aiServiceUrl = process.env.AI_SERVICE_URL || "http://localhost:5001";
  }

  // Get measurements from image using AI
  async getMeasurementsFromImage(imagePath) {
    try {
      const formData = new FormData();
      const fileStream = fs.createReadStream(imagePath);
      formData.append("image", fileStream);

      console.log(`📤 Sending image to AI Service: ${this.aiServiceUrl}/predict`);

      const response = await axios.post(`${this.aiServiceUrl}/predict`, formData, {
        headers: formData.getHeaders(),
        timeout: 30000, // 30 seconds timeout
      });

      console.log("✅ AI Response received:", response.data);

      // Validate response structure
      if (!response.data || typeof response.data !== "object") {
        throw new Error("Invalid AI response format");
      }

      return {
        height: response.data.height,
        weight: response.data.weight || null,
        chest: response.data.chest,
        waist: response.data.waist,
        hips: response.data.hips,
      };
    } catch (error) {
      console.error("❌ AI Service Error:", error.message);

      if (error.code === "ECONNREFUSED") {
        throw new Error(
          "AI Service is not available. Please make sure the AI service is running at " + this.aiServiceUrl
        );
      }

      throw new Error(`Failed to get measurements from AI: ${error.message}`);
    }
  }

  // Health check for AI service
  async healthCheck() {
    try {
      const response = await axios.get(`${this.aiServiceUrl}/health`, {
        timeout: 5000,
      });
      return response.status === 200;
    } catch (error) {
      console.warn("⚠️ AI Service health check failed:", error.message);
      return false;
    }
  }

  // Test AI Service Connection
  async testConnection() {
    try {
      console.log(`🔍 Testing connection to AI Service at ${this.aiServiceUrl}...`);
      const isHealthy = await this.healthCheck();

      if (isHealthy) {
        console.log("✅ AI Service Connection: OK");
        return true;
      } else {
        console.log("⚠️ AI Service Connection: Available but health check failed");
        return false;
      }
    } catch (error) {
      console.log("❌ AI Service Connection: FAILED");
      return false;
    }
  }
}

module.exports = new AIService();
