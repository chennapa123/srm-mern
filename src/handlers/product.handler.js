const ProductService = require('../services/product.service');

class ProductHandler {
  static createProduct(req, res) {
    try {
      const { name, description, price, quantity } = req.body;
      const newProduct = ProductService.createProduct({
        name,
        description,
        price,
        quantity: quantity || 0
      });
      res.status(201).json({
        success: true,
        message: 'Product created successfully',
        data: newProduct
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message
      });
    }
  }

  static getAllProducts(req, res) {
    try {
      const products = ProductService.getAllProducts();
      res.status(200).json({
        success: true,
        message: 'Products retrieved successfully',
        data: products
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  static getProductById(req, res) {
    try {
      const { id } = req.params;
      const product = ProductService.getProductById(id);
      res.status(200).json({
        success: true,
        message: 'Product retrieved successfully',
        data: product
      });
    } catch (error) {
      res.status(404).json({
        success: false,
        message: error.message
      });
    }
  }

  static updateProduct(req, res) {
    try {
      const { id } = req.params;
      const { name, description, price, quantity } = req.body;
      const updatedProduct = ProductService.updateProduct(id, {
        name,
        description,
        price,
        quantity
      });
      res.status(200).json({
        success: true,
        message: 'Product updated successfully',
        data: updatedProduct
      });
    } catch (error) {
      res.status(404).json({
        success: false,
        message: error.message
      });
    }
  }

  static deleteProduct(req, res) {
    try {
      const { id } = req.params;
      const deletedProduct = ProductService.deleteProduct(id);
      res.status(200).json({
        success: true,
        message: 'Product deleted successfully',
        data: deletedProduct
      });
    } catch (error) {
      res.status(404).json({
        success: false,
        message: error.message
      });
    }
  }
}

module.exports = ProductHandler;
