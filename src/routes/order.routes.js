const express = require('express');
const OrderHandler = require('../handlers/order.handler');

const router = express.Router();

router.post('/orders', OrderHandler.createOrder);
router.get('/orders', OrderHandler.getAllOrders);
router.get('/orders/:id', OrderHandler.getOrderById);
router.get('/users/:userId/orders', OrderHandler.getOrdersByUserId);
router.put('/orders/:id', OrderHandler.updateOrder);
router.delete('/orders/:id', OrderHandler.deleteOrder);

module.exports = router;
