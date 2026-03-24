const Order = require("../models/order.model");
const OrderItem = require("../models/orderItem.model");
const Product = require("../models/product.model");

// Get all orders (admin)
exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.getAll();
    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ message: "Error fetching orders", error: error.message });
  }
};

// Get order by ID
exports.getOrderById = async (req, res) => {
  try {
    const { orderId } = req.params;
    const order = await Order.getById(orderId);

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    // Get order items
    const items = await OrderItem.getByOrderId(orderId);

    res.status(200).json({ ...order, items });
  } catch (error) {
    res.status(500).json({ message: "Error fetching order", error: error.message });
  }
};

// Get user orders
exports.getUserOrders = async (req, res) => {
  try {
    const { userId } = req.params;
    const orders = await Order.getByUserId(userId);
    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ message: "Error fetching user orders", error: error.message });
  }
};

// Create order
exports.createOrder = async (req, res) => {
  try {
    const { userId, items } = req.body;

    if (!userId || !items || items.length === 0) {
      return res.status(400).json({ message: "User ID and items are required" });
    }

    // Calculate total price
    let totalPrice = 0;
    for (const item of items) {
      const product = await Product.getById(item.productId);
      if (!product) {
        return res.status(404).json({ message: `Product ${item.productId} not found` });
      }
      totalPrice += product.price * item.quantity;
    }

    // Create order
    const orderId = await Order.create(userId, totalPrice, "pending");

    // Add items to order
    for (const item of items) {
      await OrderItem.create(orderId, item.productId, item.quantity);
    }

    res.status(201).json({
      message: "Order created successfully",
      orderId,
      totalPrice,
    });
  } catch (error) {
    res.status(500).json({ message: "Error creating order", error: error.message });
  }
};

// Update order status
exports.updateOrderStatus = async (req, res) => {
  try {
    const { orderId } = req.params;
    const { status } = req.body;

    const order = await Order.getById(orderId);
    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    if (!status) {
      return res.status(400).json({ message: "Status is required" });
    }

    await Order.updateStatus(orderId, status);

    res.status(200).json({ message: "Order status updated successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error updating order status", error: error.message });
  }
};

// Add item to order
exports.addOrderItem = async (req, res) => {
  try {
    const { orderId } = req.params;
    const { productId, quantity } = req.body;

    if (!productId || !quantity) {
      return res.status(400).json({ message: "Product ID and quantity are required" });
    }

    const order = await Order.getById(orderId);
    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    const product = await Product.getById(productId);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    const orderItemId = await OrderItem.create(orderId, productId, quantity);

    // Update order total price
    const newTotal = parseFloat(order.total_price) + product.price * quantity;
    await Order.updateTotalPrice(orderId, newTotal);

    res.status(201).json({
      message: "Item added to order successfully",
      orderItemId,
    });
  } catch (error) {
    res.status(500).json({ message: "Error adding item to order", error: error.message });
  }
};

// Remove item from order
exports.removeOrderItem = async (req, res) => {
  try {
    const { orderItemId, orderId } = req.params;

    const item = await OrderItem.getById(orderItemId);
    if (!item) {
      return res.status(404).json({ message: "Order item not found" });
    }

    const order = await Order.getById(orderId);
    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    // Calculate new total
    const itemCost = item.price * item.quantity;
    const newTotal = parseFloat(order.total_price) - itemCost;

    await OrderItem.delete(orderItemId);
    await Order.updateTotalPrice(orderId, Math.max(0, newTotal));

    res.status(200).json({ message: "Item removed from order successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error removing item from order", error: error.message });
  }
};

// Delete order
exports.deleteOrder = async (req, res) => {
  try {
    const { orderId } = req.params;

    const order = await Order.getById(orderId);
    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    // Delete order items first
    await OrderItem.deleteByOrderId(orderId);

    // Delete order
    await Order.delete(orderId);

    res.status(200).json({ message: "Order deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting order", error: error.message });
  }
};
