const Product = require('../models/Product');
const mysql = require('mysql2');

// 创建数据库连接池
const db = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'your-mysql-password', // 替换为你的 MySQL 密码
  database: 'shopping_mall'
});

exports.getProducts = async (req, res) => {
  try {
    const products = await Product.findAll();
    res.json(products);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};

exports.getProductById = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findById(id);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.json(product);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};

// 新增：更新商品图片路径
exports.updateProductImage = async (req, res) => {
  const { productId } = req.params;
  const { imagePath } = req.body;

  const query = 'UPDATE products SET image = ? WHERE id = ?';
  try {
    await db.promise().execute(query, [imagePath, productId]);
    res.status(200).json({ message: 'Image path updated successfully' });
  } catch (error) {
    console.error('Error updating image path:', error);
    res.status(500).json({ error: 'Error updating image path' });
  }
};