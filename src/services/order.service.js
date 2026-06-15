const OrderModel = require('../models/order.model');
const UserModel = require('../models/user.model');

class OrderService {
  static createOrder(orderData) {
    if (!orderData.userId || !orderData.productId || !orderData.quantity || !orderData.totalPrice) {
      throw new Error('User ID, Product ID, Quantity, and Total Price are required');
    }

    if (!UserModel.getById(orderData.userId)) {
      throw new Error('User not found');
    }

    if (orderData.quantity <= 0) {
      throw new Error('Quantity must be greater than 0');
    }

    if (orderData.totalPrice < 0) {
      throw new Error('Total price cannot be negative');
    }

    return OrderModel.create(orderData);
  }

  static getAllOrders() {
    return OrderModel.getAll();
  }

  static getOrderById(id) {
    const order = OrderModel.getById(id);
    if (!order) {
      throw new Error('Order not found');
    }
    return order;
  }

  static getOrdersByUserId(userId) {
    if (!UserModel.getById(userId)) {
      throw new Error('User not found');
    }
    return OrderModel.getByUserId(userId);
  }

  static updateOrder(id, updateData) {
    if (!OrderModel.getById(id)) {
      throw new Error('Order not found');
    }

    if (updateData.quantity && updateData.quantity <= 0) {
      throw new Error('Quantity must be greater than 0');
    }

    if (updateData.totalPrice && updateData.totalPrice < 0) {
      throw new Error('Total price cannot be negative');
    }

    return OrderModel.update(id, updateData);
  }

  static deleteOrder(id) {
    const order = OrderModel.delete(id);
    if (!order) {
      throw new Error('Order not found');
    }
    return order;
  }
}

module.exports = OrderService;
