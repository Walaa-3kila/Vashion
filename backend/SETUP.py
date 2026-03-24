"""
🚀 Quick Start Guide for Vashion Backend
"""

import os
import subprocess
import platform

print("\n" + "="*60)
print("🎨 VASHION BACKEND - QUICK START SETUP")
print("="*60 + "\n")

# Step 1: Check Node.js
print("✅ Step 1: Checking Node.js installation...")
try:
    node_version = subprocess.check_output(['node', '--version']).decode().strip()
    print(f"   ✓ Node.js {node_version} is installed")
except:
    print("   ✗ Node.js is not installed. Please install from https://nodejs.org")
    exit(1)

# Step 2: Install dependencies
print("\n✅ Step 2: Installing dependencies...")
if os.path.exists('node_modules'):
    print("   ✓ Dependencies already installed")
else:
    result = subprocess.run(['npm', 'install'], capture_output=True)
    if result.returncode == 0:
        print("   ✓ Dependencies installed successfully")
    else:
        print("   ✗ Failed to install dependencies")
        print(result.stderr.decode())
        exit(1)

# Step 3: Database setup
print("\n✅ Step 3: Database setup")
print("   📝 Run this command to create database:")
print("   mysql -u root -p < database.sql")
print("   Then enter your password when prompted")

# Step 4: Environment configuration
print("\n✅ Step 4: Configuration")
if os.path.exists('.env'):
    print("   ✓ .env file exists")
else:
    print("   ⚠️  .env file not found. Creating with default values...")
    with open('.env', 'w') as f:
        f.write("""DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=Ms@@56200
DB_NAME=vashion
PORT=5000
NODE_ENV=development
JWT_SECRET=your_jwt_secret_key_change_this_in_production
JWT_EXPIRE=7d
AI_SERVICE_URL=http://localhost:5001
""")
    print("   ✓ Default .env created")

# Step 5: Display startup commands
print("\n" + "="*60)
print("🚀 READY TO START!")
print("="*60 + "\n")

print("📌 Command to run backend:")
print("   npm run dev")

print("\n📌 To run AI service (Python, optional):")
print("   python ai_service_sample.py")

print("\n📌 API will be available at:")
print("   http://localhost:5000")

print("\n📌 API Documentation:")
print("   • See README.md for complete API documentation")
print("   • See API_EXAMPLES.json for request examples")
print("   • See AI_INTEGRATION.md for AI service integration")

print("\n📌 Testing:")
print("   curl http://localhost:5000/health")

print("\n" + "="*60 + "\n")

print("💡 Tips:")
print("   1. Make sure MySQL is running before starting the backend")
print("   2. Create the database with: mysql -u root -p < database.sql")
print("   3. Update .env file with your database credentials")
print("   4. AI Service is optional for development")
print("   5. Use 'npm run dev' for development with auto-reload")

print("\n✨ Good luck! 🎨👕\n")
