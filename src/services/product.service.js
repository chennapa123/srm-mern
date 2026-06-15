const ProductModel = require('../models/product.model');

class ProductService {
  static createProduct(productData) {
    if (!productData.name || !productData.price) {
      throw new Error('Product name and price are required');
    }

    if (productData.price < 0) {
      throw new Error('Price cannot be negative');
    }

    return ProductModel.create(productData);
  }

  static getAllProducts() {
    return ProductModel.getAll();
  }

  static getProductById(id) {
    const product = ProductModel.getById(id);
    if (!product) {
      throw new Error('Product not found');
    }
    return product;
  }

  static updateProduct(id, updateData) {
    if (!ProductModel.getById(id)) {
      throw new Error('Product not found');
    }

    if (updateData.price && updateData.price < 0) {
      throw new Error('Price cannot be negative');
    }

    return ProductModel.update(id, updateData);
  }

  static deleteProduct(id) {
    const product = ProductModel.delete(id);
    if (!product) {
      throw new Error('Product not found');
    }
    return product;
  }
}

module.exports = ProductService;
