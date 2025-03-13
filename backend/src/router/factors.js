const express = require('express');
const router = express.Router();

const checkUserRole = require('../utils/autorizationMildware');
const factorsValidator = require('../validators/factorsValidator');

const factorController = require('../controllers/factorController');

/* 
    GET /factors
    Devuelve: listado de factores
*/
router.get('/factors', factorController.get_all_factors);

/*
    POST /factors
    Contenido de la solicitud: {user: id, factor: factor}
    Devuelve: el identificador del elemento insertado si se tiene autorización (administrador o evaluador jefe)
*/
// router.post('/factors', checkUserRole('chief auditor'), factorsValidator, factorController.create_factor);

/*
    GET /factors/:id
    Contenido de la solicitud: {user: id, factor: id}
    Devuelve: el factor si se tienen autorización
*/
// router.get('/factors/:id', checkUserRole('chief auditor'), factorController.get_factor);

/*
    DELETE /factors/:id
    Contenido de la solicitud: {user :id, factor: id}
    Devuelve: el identificador del elemento borrado si se tiene autorización
*/
// router.delete('/factors/:id', checkUserRole('chief auditor'), factorController.delete_factor);

/*
    PUT /factors/:id
    Contenido de la solicitud: {user: id, factor: factor}
    Devuelve: el identificador del elemento modificado si se tiene autorización
*/
// router.put('/factors/:id', checkUserRole('chief auditor'), factorController.update_factor);

/*
    DELETE /factors
    Contenido de la solicitud: {user: id, factorsIds: [id1, id2, id3, ...]}
    Devuelve: los identificadores de los elementos borrados si se tiene autorización
*/
// router.delete('/factors', checkUserRole('chief auditor'), factorController.delete_all_factors);

module.exports = router;