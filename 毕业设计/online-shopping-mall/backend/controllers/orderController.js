const Order = require('../models/Order');

exports.createOrder = async (req, res) => {
  try {
    const { address, paymentMethod, items, totalPrice } = req.body;
    const userId = req.userId;

    const orderId = await Order.create({
      userId,
      address,
      paymentMethod,
      items,
      totalPrice
    });

    res.status(201).json({ orderId, message: 'Order created successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};