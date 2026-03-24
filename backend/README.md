# Vashion Backend 🎨👕

Backend API for **Vashion** - Smart Clothing Try-On Platform built with Node.js + Express.js

## 🎯 Project Overview

Vashion is an innovative e-commerce platform that allows users to:

- ✅ Register and manage accounts
- 📐 Add measurements manually or extract from selfie using AI
- 👤 Generate personalized avatars
- 👕 Try-on clothes virtually on their avatar
- 🛒 Browse and purchase products
- ❤️ Save favorites to wishlist

## 🏗️ Project Structure

```
vashion-backend/
├── src/
│   ├── config/
│   │   └── db.js                 # Database connection pool
│   ├── models/                   # Database models
│   │   ├── user.model.js
│   │   ├── category.model.js
│   │   ├── product.model.js
│   │   ├── measurement.model.js
│   │   ├── avatar.model.js
│   │   ├── userAvatar.model.js
│   │   ├── order.model.js
│   │   ├── orderItem.model.js
│   │   ├── wishlist.model.js
│   │   └── tryOn.model.js
│   ├── controllers/              # Business logic
│   │   ├── user.controller.js
│   │   ├── category.controller.js
│   │   ├── product.controller.js
│   │   ├── measurement.controller.js
│   │   ├── avatar.controller.js
│   │   ├── order.controller.js
│   │   ├── wishlist.controller.js
│   │   └── tryOn.controller.js
│   ├── routes/                   # API routes
│   │   ├── user.routes.js
│   │   ├── category.routes.js
│   │   ├── product.routes.js
│   │   ├── measurement.routes.js
│   │   ├── avatar.routes.js
│   │   ├── order.routes.js
│   │   ├── wishlist.routes.js
│   │   └── tryOn.routes.js
│   ├── services/                 # External services
│   │   ├── ai.service.js         # AI integration
│   │   ├── avatar.service.js     # Avatar generation
│   │   └── order.service.js      # Order processing
│   ├── middleware/               # Custom middleware
│   │   ├── auth.middleware.js    # JWT authentication
│   │   └── error.middleware.js   # Error handling
│   ├── utils/
│   │   └── helpers.js            # Helper functions
│   └── app.js                    # Express app setup
├── uploads/                      # User uploaded files (images)
├── server.js                     # Server entry point
├── package.json
├── .env                          # Environment variables
├── .gitignore
├── database.sql                  # Database schema
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14+)
- MySQL Server (v5.7+)
- Python (for AI service - future integration)

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd vashion-backend
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Setup Database**

   ```bash
   mysql -u root -p < database.sql
   ```

4. **Configure environment variables**
   Create `.env` file with:

   ```env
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
   ```

5. **Start the server**

   ```bash
   npm run dev
   ```

   Server will run on `http://localhost:5000`

## 📚 API Endpoints

### 👤 Users

- `POST /api/users/register` - Register new user
- `POST /api/users/login` - User login
- `GET /api/users` - Get all users (protected)
- `GET /api/users/:userId` - Get user by ID
- `PUT /api/users/:userId` - Update user profile
- `DELETE /api/users/:userId` - Delete user

### 📂 Categories

- `GET /api/categories` - Get all categories
- `GET /api/categories/:categoryId` - Get category by ID
- `POST /api/categories` - Create category (protected)
- `PUT /api/categories/:categoryId` - Update category (protected)
- `DELETE /api/categories/:categoryId` - Delete category (protected)

### 👕 Products

- `GET /api/products` - Get all products
- `GET /api/products/:productId` - Get product by ID
- `GET /api/products/category/:categoryId` - Get products by category
- `GET /api/products/smart-fit` - Get smart-fit products
- `GET /api/products/search?q=<query>` - Search products
- `POST /api/products` - Create product (protected)
- `PUT /api/products/:productId` - Update product (protected)
- `DELETE /api/products/:productId` - Delete product (protected)

### 📐 Measurements

- `GET /api/measurements` - Get all measurements
- `GET /api/measurements/user/:userId` - Get user measurements
- `GET /api/measurements/user/:userId/latest` - Get latest user measurement
- `POST /api/measurements/user/:userId/manual` - Add manual measurements
- `POST /api/measurements/user/:userId/upload-image` - Upload image for AI extraction
- `PUT /api/measurements/:measurementId` - Update measurement
- `DELETE /api/measurements/:measurementId` - Delete measurement

### 👤 Avatars

- `GET /api/avatars` - Get all avatars
- `GET /api/avatars/:avatarId` - Get avatar by ID
- `GET /api/avatars/body-type/:bodyType` - Get avatars by body type
- `GET /api/avatars/user/:userId` - Get user's avatars (protected)
- `GET /api/avatars/user/:userId/latest` - Get user's latest avatar (protected)
- `POST /api/avatars/user/:userId/generate` - Generate avatar from measurements (protected)
- `POST /api/avatars` - Create avatar (protected)
- `PUT /api/avatars/:avatarId` - Update avatar (protected)
- `DELETE /api/avatars/:avatarId` - Delete avatar (protected)

### 🛒 Orders

- `GET /api/orders` - Get all orders (protected)
- `GET /api/orders/:orderId` - Get order by ID (protected)
- `GET /api/orders/user/:userId` - Get user orders (protected)
- `POST /api/orders` - Create order (protected)
- `PUT /api/orders/:orderId/status` - Update order status (protected)
- `POST /api/orders/:orderId/items` - Add item to order (protected)
- `DELETE /api/orders/:orderId/items/:orderItemId` - Remove item from order (protected)
- `DELETE /api/orders/:orderId` - Delete order (protected)

### ❤️ Wishlist

- `GET /api/wishlist/user/:userId` - Get user wishlist (protected)
- `GET /api/wishlist/user/:userId/count` - Get wishlist count (protected)
- `GET /api/wishlist/user/:userId/product/:productId` - Check if product in wishlist (protected)
- `POST /api/wishlist` - Add to wishlist (protected)
- `DELETE /api/wishlist/:wishlistId` - Remove from wishlist (protected)
- `DELETE /api/wishlist/user/:userId/product/:productId` - Remove by product (protected)

### 📸 Try-On

- `GET /api/try-on` - Get all try-on results
- `GET /api/try-on/:tryOnId` - Get try-on result by ID (protected)
- `GET /api/try-on/user/:userId` - Get user's try-on results (protected)
- `GET /api/try-on/product/:productId` - Get product try-on results (protected)
- `POST /api/try-on` - Create try-on result (protected)
- `DELETE /api/try-on/:tryOnId` - Delete try-on result (protected)

## 🔐 Authentication

All protected endpoints require JWT token in header:

```
Authorization: Bearer <token>
```

Get token by logging in:

```bash
curl -X POST http://localhost:5000/api/users/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"password123"}'
```

## 🤖 AI Integration

The backend supports measurement extraction from images via AI service.

### AI Service Communication

**Request Format:**

```
POST http://ai-service/predict
Content-Type: multipart/form-data

image: <image_file>
```

**Expected Response:**

```json
{
  "height": 170,
  "weight": 65,
  "chest": 90,
  "waist": 75,
  "hips": 95
}
```

### Integration Example

```bash
curl -X POST http://localhost:5000/api/measurements/user/1/upload-image \
  -H "Authorization: Bearer <token>" \
  -F "image=@/path/to/image.jpg"
```

## 📊 Database Schema

### Users Table

- `user_id` - Primary Key
- `user_name` - User's full name
- `email` - Unique email
- `password` - Hashed password
- `created_at` - Registration timestamp

### Products Table

- `product_id` - Primary Key
- `product_name` - Product name
- `description` - Product description
- `price` - Product price
- `category_id` - Foreign Key to categories
- `image_url` - Product image URL
- `is_smart_fit` - Boolean flag for smart-fit products
- `created_at` - Creation timestamp

### Measurements Table

- `measurement_id` - Primary Key
- `user_id` - Foreign Key to users
- `height` - User height
- `weight` - User weight
- `chest` - Chest measurement
- `waist` - Waist measurement
- `hips` - Hip measurement
- `source` - Source of measurement (manual/image)
- `created_at` - Timestamp

### Avatars Table

- `avatar_id` - Primary Key
- `avatar_name` - Avatar name
- `file_url` - 3D model file URL
- `body_type` - Body type category

## 🔧 Technologies Used

- **Express.js** - Web framework
- **MySQL** - Database
- **JWT** - Authentication
- **Multer** - File upload
- **Axios** - HTTP client
- **Bcrypt** - Password hashing
- **CORS** - Cross-origin requests

## 📝 Example Usage

### Register User

```bash
curl -X POST http://localhost:5000/api/users/register \
  -H "Content-Type: application/json" \
  -d '{
    "userName":"Ahmed",
    "email":"ahmed@example.com",
    "password":"password123",
    "confirmPassword":"password123"
  }'
```

### Add Manual Measurements

```bash
curl -X POST http://localhost:5000/api/measurements/user/1/manual \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "height":170,
    "weight":65,
    "chest":90,
    "waist":75,
    "hips":95
  }'
```

### Create Product

```bash
curl -X POST http://localhost:5000/api/products \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "productName":"T-Shirt",
    "description":"Comfortable Cotton T-Shirt",
    "price":29.99,
    "categoryId":1,
    "imageUrl":"http://example.com/tshirt.jpg",
    "isSmartFit":true
  }'
```

## 📱 Frontend Integration

For Flutter frontend integration, use the Base URL:

```
http://localhost:5000 (development)
```

Or your production server URL.

## 🐛 Error Handling

All endpoints return consistent error responses:

```json
{
  "message": "Error description",
  "error": "Detailed error (development only)"
}
```

## 🚧 Future Enhancements

- [ ] WebSocket for real-time notifications
- [ ] Payment gateway integration
- [ ] Advanced avatar customization
- [ ] Recommendation engine
- [ ] AR try-on feature
- [ ] Analytics dashboard

## 📝 License

ISC

## 👥 Team

Vashion Development Team

---

**Happy Coding! 🚀**
