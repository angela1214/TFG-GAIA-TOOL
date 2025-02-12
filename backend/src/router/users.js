const express = require('express');
const router = express.Router();

const usersValidator = require('../validators/usersValidator');
const checkUserRole = require('../utils/autorizationMildware');

const userController = require('../controllers/userController');

/* 
    POST /register
    Contenido de la solicitud: { user: user }
    Devuelve: el identificador del elemento insertado y el token creado
*/
router.post('/register', usersValidator, userController.register);

/* 
    POST /login
    Contenido de la solicitud: { username: username, password: password }
    Devuelve: el identificador y el nombre del usuario y el token generado
*/
router.post('/login', userController.login);

/* 
    GET /logout
    Devuelve: borra el token de las cookies
*/
router.get('/logout', userController.logout);

/* 
    GET /users
    Devuelve: listado de usuarios
*/
router.get('/users', userController.get_all_users);

/*
    PUT /users/:id
    Contenido de la solicitud: {user: user}
    Devuelve: el identificador del elemento modificado
*/
router.put('/users/:id', checkUserRole('admin'), usersValidator, userController.update_user)

module.exports = router;