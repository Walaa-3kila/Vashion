use vashion;

-- Users Table
CREATE TABLE IF NOT EXISTS users (
 user_id INT AUTO_INCREMENT PRIMARY KEY,
 user_name VARCHAR(200),
 email VARCHAR(100) UNIQUE,
 password VARCHAR(100),
 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Categories Table
CREATE TABLE IF NOT EXISTS categories (
 category_id INT AUTO_INCREMENT PRIMARY KEY,
 category_name VARCHAR(100)
);

-- Products Table
CREATE TABLE IF NOT EXISTS products (
 product_id INT AUTO_INCREMENT PRIMARY KEY,
 product_name VARCHAR(255),
 description TEXT,
 price DECIMAL(10,2),
 category_id INT,
 image_url TEXT,
 is_smart_fit BOOLEAN DEFAULT false,
 created_at TIMESTAMP,
 FOREIGN KEY (category_id) REFERENCES categories(category_id)
);

-- Measurements Table
CREATE TABLE IF NOT EXISTS measurements (
 measurement_id INT AUTO_INCREMENT PRIMARY KEY,
 user_id INT,
 height FLOAT,
 weight FLOAT,
 chest FLOAT,
 waist FLOAT,
 hips FLOAT,
 source ENUM('manual','image'),
 created_at TIMESTAMP,
 FOREIGN KEY (user_id) REFERENCES users(user_id)
);

-- Avatars Table
CREATE TABLE IF NOT EXISTS avatars (
 avatar_id INT AUTO_INCREMENT PRIMARY KEY,
 avatar_name VARCHAR(50),
 file_url TEXT,
 body_type VARCHAR(50)
);

-- User Avatars Table
CREATE TABLE IF NOT EXISTS user_avatars (
 user_avatar_id INT AUTO_INCREMENT PRIMARY KEY,
 user_id INT,
 avatar_id INT,
 created_at TIMESTAMP,
 FOREIGN KEY (user_id) REFERENCES users(user_id),
 FOREIGN KEY (avatar_id) REFERENCES avatars(avatar_id)
);

-- Orders Table
CREATE TABLE IF NOT EXISTS orders (
 order_id INT AUTO_INCREMENT PRIMARY KEY,
 user_id INT,
 total_price DECIMAL(10,2),
 status VARCHAR(50),
 created_at TIMESTAMP,
 FOREIGN KEY (user_id) REFERENCES users(user_id)
);

-- Order Items Table
CREATE TABLE IF NOT EXISTS order_items (
 order_item_id INT AUTO_INCREMENT PRIMARY KEY,
 order_id INT,
 product_id INT,
 quantity INT,
 FOREIGN KEY (order_id) REFERENCES orders(order_id),
 FOREIGN KEY (product_id) REFERENCES products(product_id)
);

-- Wishlist Table
CREATE TABLE IF NOT EXISTS wishlist (
 wishlist_id INT AUTO_INCREMENT PRIMARY KEY,
 user_id INT,
 product_id INT,
 FOREIGN KEY (user_id) REFERENCES users(user_id),
 FOREIGN KEY (product_id) REFERENCES products(product_id)
);

-- Try-On Results Table
CREATE TABLE IF NOT EXISTS try_on_results (
 try_on_result_id INT AUTO_INCREMENT PRIMARY KEY,
 user_id INT,
 product_id INT,
 avatar_id INT,
 result_url TEXT,
 created_at TIMESTAMP,
 FOREIGN KEY (user_id) REFERENCES users(user_id),
 FOREIGN KEY (product_id) REFERENCES products(product_id),
 FOREIGN KEY (avatar_id) REFERENCES avatars(avatar_id)
);
