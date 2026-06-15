const OrderService = require('../services/order.service');

class OrderHandler {
  static createOrder(req, res) {
    try {
      const { userId, productId, quantity, totalPrice, status } = req.body;
      const newOrder = OrderService.createOrder({
        userId,
        productId,
        quantity,
        totalPrice,
        status: status || 'pending'
      });
      res.status(201).json({
        success: true,
        message: 'Order created successfully',
        data: newOrder
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message
      });
    }
  }

  static getAllOrders(req, res) {
    try {
      const orders = OrderService.getAllOrders();
      res.status(200).json({
        success: true,
        message: 'Orders retrieved successfully',
        data: orders
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  static getOrderById(req, res) {
    try {
      const { id } = req.params;
      const order = OrderService.getOrderById(id);
      res.status(200).json({
        success: true,
        message: 'Order retrieved successfully',
        data: order
      });
    } catch (error) {
      res.status(404).json({
        success: false,
        message: error.message
      });
    }
  }

  static getOrdersByUserId(req, res) {
    try {
      const { userId } = req.params;
      const orders = OrderService.getOrdersByUserId(userId);
      res.status(200).json({
        success: true,
        message: 'Orders retrieved successfully',
        data: orders
      });
    } catch (error) {
      res.status(404).json({
        success: false,
        message: error.message
      });
    }
  }

  static updateOrder(req, res) {
    try {
      const { id } = req.params;
      const { userId, productId, quantity, totalPrice, status } = req.body;
      const updatedOrder = OrderService.updateOrder(id, {
        userId,
        productId,
        quantity,
        totalPrice,
        status
      });
      res.status(200).json({
        success: true,
        message: 'Order updated successfully',
        data: updatedOrder
      });
    } catch (error) {
      res.status(404).json({
        success: false,
        message: error.message
      });
    }
  }

  static deleteOrder(req, res) {
    try {
      const { id } = req.params;
      const deletedOrder = OrderService.deleteOrder(id);
      res.status(200).json({
        success: true,
        message: 'Order deleted successfully',
        data: deletedOrder
      });
    } catch (error) {
      res.status(404).json({
        success: false,
        message: error.message
      });
    }
  }
}

module.exports = OrderHandler;
