let products = [];
let productId = 1;

class ProductModel {
  static create(productData) {
    const newProduct = {
      id: productId++,
      name: productData.name,
      description: productData.description,
      price: productData.price,
      quantity: productData.quantity,
      createdAt: new Date()
    };
    products.push(newProduct);
    return newProduct;
  }

  static getAll() {
    return products;
  }

  static getById(id) {
    return products.find(product => product.id === parseInt(id));
  }

  static update(id, updateData) {
    const product = products.find(product => product.id === parseInt(id));
    if (!product) return null;

    Object.assign(product, updateData, { updatedAt: new Date() });
    return product;
  }

  static delete(id) {
    const index = products.findIndex(product => product.id === parseInt(id));
    if (index === -1) return null;

    const deletedProduct = products.splice(index, 1);
    return deletedProduct[0];
  }
}

module.exports = ProductModel;
