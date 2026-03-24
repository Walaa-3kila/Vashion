const Product = require("../models/product.model");

// Get all products
exports.getAllProducts = async (req, res) => {
  try {
    const products = await Product.getAll();
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: "Error fetching products", error: error.message });
  }
};

// Get product by ID
exports.getProductById = async (req, res) => {
  try {
    const { productId } = req.params;
    const product = await Product.getById(productId);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json(product);
  } catch (error) {
    res.status(500).json({ message: "Error fetching product", error: error.message });
  }
};

// Get products by category
exports.getProductsByCategory = async (req, res) => {
  try {
    const { categoryId } = req.params;
    const products = await Product.getByCategoryId(categoryId);
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: "Error fetching products", error: error.message });
  }
};

// Get smart-fit products
exports.getSmartFitProducts = async (req, res) => {
  try {
    const products = await Product.getSmartFitProducts();
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: "Error fetching smart-fit products", error: error.message });
  }
};

// Search products
exports.searchProducts = async (req, res) => {
  try {
    const { q } = req.query;

    if (!q) {
      return res.status(400).json({ message: "Search query is required" });
    }

    const products = await Product.search(q);
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: "Error searching products", error: error.message });
  }
};

// Create product
exports.createProduct = async (req, res) => {
  try {
    const { productName, description, price, categoryId, imageUrl, isSmartFit } = req.body;

    // Validation
    if (!productName || !price || !categoryId) {
      return res.status(400).json({ message: "Product name, price, and category are required" });
    }

    const productId = await Product.create(
      productName,
      description,
      price,
      categoryId,
      imageUrl,
      isSmartFit || false
    );

    res.status(201).json({
      message: "Product created successfully",
      productId,
    });
  } catch (error) {
    res.status(500).json({ message: "Error creating product", error: error.message });
  }
};

// Update product
exports.updateProduct = async (req, res) => {
  try {
    const { productId } = req.params;
    const { productName, description, price, categoryId, imageUrl, isSmartFit } = req.body;

    // Check if product exists
    const product = await Product.getById(productId);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    await Product.update(
      productId,
      productName || product.product_name,
      description || product.description,
      price || product.price,
      categoryId || product.category_id,
      imageUrl || product.image_url,
      isSmartFit !== undefined ? isSmartFit : product.is_smart_fit
    );

    res.status(200).json({ message: "Product updated successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error updating product", error: error.message });
  }
};

// Delete product
exports.deleteProduct = async (req, res) => {
  try {
    const { productId } = req.params;

    // Check if product exists
    const product = await Product.getById(productId);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    await Product.delete(productId);

    res.status(200).json({ message: "Product deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting product", error: error.message });
  }
};
