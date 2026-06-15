const express = require('express');
const UserHandler = require('../handlers/user.handler');

const router = express.Router();

router.post('/users', UserHandler.createUser);
router.get('/users', UserHandler.getAllUsers);
router.get('/users/:id', UserHandler.getUserById);
router.put('/users/:id', UserHandler.updateUser);
router.delete('/users/:id', UserHandler.deleteUser);

module.exports = router;
