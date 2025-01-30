const express = require('express'); // Framework Express para construir la API
const router = express.Router(); // Crea un enrutador para manejar las rutas
const userController = require('../controllers/userController'); // Importa el controlador de usuarios

/*
    ENDPOINTS
*/

router.post('/signup', userController.signup);

router.post('/login', userController.login);

router.get('/logout', userController.logout);

router.get('/allUsers', userController.getAllUsers);

module.exports = router;