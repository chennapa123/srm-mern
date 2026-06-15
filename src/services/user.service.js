const UserModel = require('../models/user.model');

class UserService {
  static createUser(userData) {
    if (!userData.name || !userData.email || !userData.password) {
      throw new Error('Name, email, and password are required');
    }

    if (UserModel.getByEmail(userData.email)) {
      throw new Error('Email already registered');
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(userData.email)) {
      throw new Error('Invalid email format');
    }

    return UserModel.create(userData);
  }

  static getAllUsers() {
    return UserModel.getAll();
  }

  static getUserById(id) {
    const user = UserModel.getById(id);
    if (!user) {
      throw new Error('User not found');
    }
    return user;
  }

  static updateUser(id, updateData) {
    if (!UserModel.getById(id)) {
      throw new Error('User not found');
    }

    if (updateData.email && updateData.email !== UserModel.getById(id).email) {
      if (UserModel.getByEmail(updateData.email)) {
        throw new Error('Email already registered');
      }
    }

    return UserModel.update(id, updateData);
  }

  static deleteUser(id) {
    const user = UserModel.delete(id);
    if (!user) {
      throw new Error('User not found');
    }
    return user;
  }
}

module.exports = UserService;
