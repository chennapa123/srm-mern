const express = require('express');
const ProductHandler = require('../handlers/product.handler');

const router = express.Router();

router.post('/products', ProductHandler.createProduct);
router.get('/products', ProductHandler.getAllProducts);
router.get('/products/:id', ProductHandler.getProductById);
router.put('/products/:id', ProductHandler.updateProduct);
router.delete('/products/:id', ProductHandler.deleteProduct);

module.exports = router;
