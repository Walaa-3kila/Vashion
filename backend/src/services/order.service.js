const Order = require("../models/order.model");
const OrderItem = require("../models/orderItem.model");
const Product = require("../models/product.model");

class OrderService {
  // Create new order from cart
  static async createOrderFromCart(userId, cartItems) {
    try {
      let totalPrice = 0;

      // Calculate total price
      for (const item of cartItems) {
        const product = await Product.getById(item.productId);
        if (!product) {
          throw new Error(`Product ${item.productId} not found`);
        }
        totalPrice += product.price * item.quantity;
      }

      // Create order
      const orderId = await Order.create(userId, totalPrice, "pending");

      // Add items to order
      for (const item of cartItems) {
        await OrderItem.create(orderId, item.productId, item.quantity);
      }

      return {
        orderId,
        totalPrice,
        status: "pending",
        itemCount: cartItems.length,
      };
    } catch (error) {
      throw new Error(`Failed to create order: ${error.message}`);
    }
  }

  // Get order details with items
  static async getOrderDetails(orderId) {
    try {
      const order = await Order.getOrderWithItems(orderId);

      if (!order || order.length === 0) {
        throw new Error(`Order ${orderId} not found`);
      }

      // Group by order
      const orderDetails = {
        orderId: order[0].order_id,
        userId: order[0].user_id,
        userName: order[0].user_name,
        totalPrice: order[0].total_price,
        status: order[0].status,
        createdAt: order[0].created_at,
        items: order
          .filter((row) => row.product_id !== null)
          .map((row) => ({
            orderItemId: row.order_item_id,
            productId: row.product_id,
            productName: row.product_name,
            quantity: row.quantity,
            price: row.price,
            subtotal: row.price * row.quantity,
          })),
      };

      return orderDetails;
    } catch (error) {
      throw new Error(`Failed to get order details: ${error.message}`);
    }
  }

  // Update order status
  static async updateOrderStatus(orderId, status) {
    try {
      const order = await Order.getById(orderId);
      if (!order) {
        throw new Error(`Order ${orderId} not found`);
      }

      const validStatuses = ["pending", "confirmed", "shipped", "delivered", "cancelled"];
      if (!validStatuses.includes(status)) {
        throw new Error(`Invalid status: ${status}`);
      }

      await Order.updateStatus(orderId, status);

      return {
        orderId,
        status,
        message: `Order status updated to ${status}`,
      };
    } catch (error) {
      throw new Error(`Failed to update order status: ${error.message}`);
    }
  }

  // Cancel order
  static async cancelOrder(orderId) {
    try {
      const order = await Order.getById(orderId);
      if (!order) {
        throw new Error(`Order ${orderId} not found`);
      }

      if (order.status === "delivered" || order.status === "cancelled") {
        throw new Error(`Cannot cancel order with status: ${order.status}`);
      }

      await Order.updateStatus(orderId, "cancelled");

      return {
        orderId,
        status: "cancelled",
        message: "Order cancelled successfully",
      };
    } catch (error) {
      throw new Error(`Failed to cancel order: ${error.message}`);
    }
  }

  // Get user orders
  static async getUserOrders(userId) {
    try {
      const orders = await Order.getByUserId(userId);
      return orders;
    } catch (error) {
      throw new Error(`Failed to get user orders: ${error.message}`);
    }
  }

  // Get all orders
  static async getAllOrders() {
    try {
      const orders = await Order.getAll();
      return orders;
    } catch (error) {
      throw new Error(`Failed to get orders: ${error.message}`);
    }
  }

  // Add item to order
  static async addItemToOrder(orderId, productId, quantity) {
    try {
      const order = await Order.getById(orderId);
      if (!order) {
        throw new Error(`Order ${orderId} not found`);
      }

      const product = await Product.getById(productId);
      if (!product) {
        throw new Error(`Product ${productId} not found`);
      }

      const itemId = await OrderItem.create(orderId, productId, quantity);

      // Update order total
      const newTotal = parseFloat(order.total_price) + product.price * quantity;
      await Order.updateTotalPrice(orderId, newTotal);

      return {
        orderItemId: itemId,
        orderId,
        productId,
        quantity,
        price: product.price,
      };
    } catch (error) {
      throw new Error(`Failed to add item to order: ${error.message}`);
    }
  }

  // Remove item from order
  static async removeItemFromOrder(orderItemId) {
    try {
      const item = await OrderItem.getById(orderItemId);
      if (!item) {
        throw new Error(`Order item ${orderItemId} not found`);
      }

      const subtotal = item.price * item.quantity;
      await OrderItem.delete(orderItemId);

      // Update order total
      // Find the order for this item to update its total
      // This would require modifying orderItem table to include order_id in more accessible way
      // For now, we'll just delete the item

      return {
        message: "Item removed from order",
        removedSubtotal: subtotal,
      };
    } catch (error) {
      throw new Error(`Failed to remove item from order: ${error.message}`);
    }
  }
}

module.exports = OrderService;
