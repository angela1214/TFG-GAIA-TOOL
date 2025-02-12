const express = require('express');
const router = express.Router();

const checkUserRole = require('../utils/autorizationMildware');
const indicatorsValidator = require('../validators/indicatorsValidator');

const indicatorController = require('../controllers/indicatorController');

/* 
    GET /indicators
    Devuelve: listado de indicadores
*/
router.get('/indicators', indicatorController.get_all_indicators);

/*
    POST /indicators
    Contenido de la solicitud: {user: id, indicator: indicator}
    Devuelve: el identificador del elemento insertado si se tiene autorización (administrador o evaluador jefe)
*/
router.post('/indicators', checkUserRole('chief auditor'), indicatorsValidator, indicatorController.create_indicator);

/*
    GET /indicators/:id
    Contenido de la solicitud: {user: id, indicator: id}
    Devuelve: el indicador si se tienen autorización
*/
router.get('/indicators/:id', checkUserRole('chief auditor'), indicatorController.get_indicator);

/*
    DELETE /indicators/:id
    Contenido de la solicitud: {user :id, indicator: id}
    Devuelve: el identificador del elemento borrado si se tiene autorización
*/
router.delete('/indicators/:id', checkUserRole('chief auditor'), indicatorController.delete_indicator);

/*
    PUT /indicators/:id
    Contenido de la solicitud: {user: id, indicator: indicator}
    Devuelve: el identificador del elemento modificado si se tiene autorización
*/
router.put('/indicators/:id', checkUserRole('chief auditor'), indicatorController.update_indicator);

/*
    DELETE /indicators
    Contenido de la solicitud: {user: id, indicatorIds: [id1, id2, id3, ...]}
    Devuelve: los identificadores de los elementos borrados si se tiene autorización
*/
router.delete('/indicators', checkUserRole('chief auditor'), indicatorController.delete_all_indicators);

module.exports = router;