const express = require("express");
const router = express.Router();
const userController = require('../controllers/user.controller.js');
const checkUserRole = require('../utils/autorizationMildware.js');
const usersValidator = require('../validators/user.validator.js');

router.post('/register', usersValidator, userController.register);

router.post('/login', userController.login);

router.get('/logout', userController.logout);

router.get('/users', userController.get_users);

router.get('/users/:id', userController.get_user);

router.put('/users/:id', checkUserRole('admin'), usersValidator, userController.update_user);

router.put('/users/:id/permission', checkUserRole('admin'), userController.change_role_user);

router.delete('/users/:id', checkUserRole('admin'), userController.delete_user);

module.exports = router;