let orders = [];
let orderId = 1;

class OrderModel {
  static create(orderData) {
    const newOrder = {
      id: orderId++,
      userId: orderData.userId,
      productId: orderData.productId,
      quantity: orderData.quantity,
      totalPrice: orderData.totalPrice,
      status: orderData.status || 'pending',
      createdAt: new Date()
    };
    orders.push(newOrder);
    return newOrder;
  }

  static getAll() {
    return orders;
  }

  static getById(id) {
    return orders.find(order => order.id === parseInt(id));
  }

  static getByUserId(userId) {
    return orders.filter(order => order.userId === parseInt(userId));
  }

  static update(id, updateData) {
    const order = orders.find(order => order.id === parseInt(id));
    if (!order) return null;

    Object.assign(order, updateData, { updatedAt: new Date() });
    return order;
  }

  static delete(id) {
    const index = orders.findIndex(order => order.id === parseInt(id));
    if (index === -1) return null;

    const deletedOrder = orders.splice(index, 1);
    return deletedOrder[0];
  }
}

module.exports = OrderModel;
