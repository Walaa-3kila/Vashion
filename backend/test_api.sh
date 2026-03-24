#!/bin/bash
# Vashion API Testing Script

echo ""
echo "=================================================="
echo "🧪 VASHION API TESTING SUITE"
echo "=================================================="
echo ""

BASE_URL="http://localhost:5000"
TOKEN=""

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Function to print test results
test_endpoint() {
    local method=$1
    local endpoint=$2
    local data=$3
    local description=$4
    
    echo -e "${YELLOW}Testing:${NC} $description"
    echo "Request: $method $endpoint"
    
    if [ "$method" == "POST" ]; then
        curl -X POST "$BASE_URL$endpoint" \
            -H "Content-Type: application/json" \
            -d "$data" \
            -s | jq .
    elif [ "$method" == "GET" ]; then
        curl -X GET "$BASE_URL$endpoint" \
            -H "Authorization: Bearer $TOKEN" \
            -s | jq .
    fi
    
    echo ""
}

# Test 1: Health Check
echo -e "${GREEN}[1/5] HEALTH CHECK${NC}"
response=$(curl -s http://localhost:5000/health)
echo "Response:"
echo "$response" | jq .
echo ""

# Test 2: Register User
echo -e "${GREEN}[2/5] USER REGISTRATION${NC}"
register_data='{
  "userName": "Test User",
  "email": "test@example.com",
  "password": "password123",
  "confirmPassword": "password123"
}'

curl -X POST "$BASE_URL/api/users/register" \
    -H "Content-Type: application/json" \
    -d "$register_data" \
    -s | jq .

echo ""

# Test 3: User Login
echo -e "${GREEN}[3/5] USER LOGIN${NC}"
login_data='{
  "email": "test@example.com",
  "password": "password123"
}'

login_response=$(curl -X POST "$BASE_URL/api/users/login" \
    -H "Content-Type: application/json" \
    -d "$login_data" \
    -s)

echo "Response:"
echo "$login_response" | jq .

# Extract token
TOKEN=$(echo "$login_response" | jq -r '.token' 2>/dev/null)

if [ "$TOKEN" != "null" ] && [ -n "$TOKEN" ]; then
    echo -e "${GREEN}✓ Token received:${NC} ${TOKEN:0:20}..."
fi

echo ""

# Test 4: Get Products
echo -e "${GREEN}[4/5] GET PRODUCTS${NC}"
curl -X GET "$BASE_URL/api/products" \
    -H "Content-Type: application/json" \
    -s | jq .

echo ""

# Test 5: Get Categories
echo -e "${GREEN}[5/5] GET CATEGORIES${NC}"
curl -X GET "$BASE_URL/api/categories" \
    -H "Content-Type: application/json" \
    -s | jq .

echo ""
echo -e "${GREEN}✅ Testing Complete!${NC}"
echo ""
