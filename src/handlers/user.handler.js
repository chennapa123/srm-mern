const UserService = require('../services/user.service');

class UserHandler {
  static createUser(req, res) {
    try {
      const { name, email, password, phone, address } = req.body;
      const newUser = UserService.createUser({
        name,
        email,
        password,
        phone,
        address
      });
      res.status(201).json({
        success: true,
        message: 'User created successfully',
        data: newUser
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message
      });
    }
  }

  static getAllUsers(req, res) {
    try {
      const users = UserService.getAllUsers();
      res.status(200).json({
        success: true,
        message: 'Users retrieved successfully',
        data: users
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  static getUserById(req, res) {
    try {
      const { id } = req.params;
      const user = UserService.getUserById(id);
      res.status(200).json({
        success: true,
        message: 'User retrieved successfully',
        data: user
      });
    } catch (error) {
      res.status(404).json({
        success: false,
        message: error.message
      });
    }
  }

  static updateUser(req, res) {
    try {
      const { id } = req.params;
      const { name, email, password, phone, address } = req.body;
      const updatedUser = UserService.updateUser(id, {
        name,
        email,
        password,
        phone,
        address
      });
      res.status(200).json({
        success: true,
        message: 'User updated successfully',
        data: updatedUser
      });
    } catch (error) {
      res.status(404).json({
        success: false,
        message: error.message
      });
    }
  }

  static deleteUser(req, res) {
    try {
      const { id } = req.params;
      const deletedUser = UserService.deleteUser(id);
      res.status(200).json({
        success: true,
        message: 'User deleted successfully',
        data: deletedUser
      });
    } catch (error) {
      res.status(404).json({
        success: false,
        message: error.message
      });
    }
  }
}

module.exports = UserHandler;
