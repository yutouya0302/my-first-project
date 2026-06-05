const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');

// 获取所有商品
router.get('/', productController.getProducts);

// 获取商品详情
router.get('/:id', productController.getProductById);

// 更新商品图片路径
router.patch('/update-image/:productId', productController.updateProductImage);

module.exports = router;