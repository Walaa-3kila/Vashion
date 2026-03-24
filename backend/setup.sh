#!/bin/bash
# Vashion Backend Setup Script for Linux/Mac

echo ""
echo "=================================================="
echo "🎨 VASHION BACKEND SETUP"
echo "=================================================="
echo ""

# Check Node.js
echo "✅ Checking Node.js..."
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed"
    echo "   Install from: https://nodejs.org"
    exit 1
fi

echo "✓ Node.js $(node --version) is installed"

# Install dependencies
echo ""
echo "✅ Installing dependencies..."
npm install

# Check MySQL
echo ""
echo "✅ Checking MySQL..."
if ! command -v mysql &> /dev/null; then
    echo "⚠️  MySQL is not installed or not in PATH"
    echo "   Install from: https://dev.mysql.com/downloads/"
else
    echo "✓ MySQL is installed"
fi

# Create .env if not exists
echo ""
echo "✅ Checking configuration..."
if [ -f ".env" ]; then
    echo "✓ .env file exists"
else
    echo "⚠️  Creating default .env file..."
    cat > .env << 'EOF'
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=Ms@@56200
DB_NAME=vashion
PORT=5000
NODE_ENV=development
JWT_SECRET=your_jwt_secret_key_change_this_in_production
JWT_EXPIRE=7d
AI_SERVICE_URL=http://localhost:5001
EOF
    echo "✓ Default .env created"
fi

# Display instructions
echo ""
echo "=================================================="
echo "✨ SETUP COMPLETE!"
echo "=================================================="
echo ""
echo "📌 Next Steps:"
echo ""
echo "1. Setup Database:"
echo "   mysql -u root -p < database.sql"
echo ""
echo "2. Start the backend:"
echo "   npm run dev"
echo ""
echo "3. API will be available at:"
echo "   http://localhost:5000"
echo ""
echo "=================================="
echo ""
