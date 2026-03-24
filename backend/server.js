const app = require("./src/app");
const aiService = require("./src/services/ai.service");

const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, async () => {
  console.log("\n" + "=".repeat(50));
  console.log("🚀 VASHION BACKEND SERVER");
  console.log("=".repeat(50));
  console.log(`\n✅ Server running on port ${PORT}`);
  console.log(`📍 Environment: ${process.env.NODE_ENV || "development"}`);
  console.log(`\n📌 API Documentation:`);
  console.log(`   Base URL: http://localhost:${PORT}`);
  console.log(`   Health Check: http://localhost:${PORT}/health`);
  console.log(`\n📚 API Routes:`);
  console.log(`   • Users: /api/users`);
  console.log(`   • Categories: /api/categories`);
  console.log(`   • Products: /api/products`);
  console.log(`   • Measurements: /api/measurements`);
  console.log(`   • Avatars: /api/avatars`);
  console.log(`   • Orders: /api/orders`);
  console.log(`   • Wishlist: /api/wishlist`);
  console.log(`   • Try-On: /api/try-on`);

  // Check AI Service connection
  console.log(`\n🤖 Checking AI Service Connection...`);
  await aiService.testConnection();

  console.log("\n" + "=".repeat(50) + "\n");
});

// Handle graceful shutdown
process.on("SIGTERM", () => {
  console.log("SIGTERM received. Shutting down gracefully...");
  server.close(() => {
    console.log("Server closed");
    process.exit(0);
  });
});

process.on("SIGINT", () => {
  console.log("\nSIGINT received. Shutting down gracefully...");
  server.close(() => {
    console.log("Server closed");
    process.exit(0);
  });
});

module.exports = server;
