const db = require('../config/database');

class Order {
  static async create(orderData) {
    const { userId, address, paymentMethod, items, totalPrice } = orderData;
    const [result] = await db.query(
      'INSERT INTO orders (user_id, address, payment_method, total_price, status) VALUES (?, ?, ?, ?, ?)',
      [userId, address, paymentMethod, totalPrice, 'pending']
    );
    const orderId = result.insertId;

    // Insert order items
    await db.query(
      'INSERT INTO order_items (order_id, product_id, quantity, price) VALUES ?',
      [items.map(item => [orderId, item.productId, item.quantity, item.price])]
    );

    return orderId;
  }
}

module.exports = Order;