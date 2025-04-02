const express = require('express');
const router = express.Router();

const checkUserRole = require('../utils/autorizationMildware');
const processValidator = require('../validators/procesessValidator');

const processController = require('../controllers/processController');

/* 
    GET /procesess
    Devuelve: listado de procesos de negocio
*/
router.get('/procesess', processController.get_all_procesess);

/*
    POST /procesess
    Contenido de la solicitud: {user: id, process: process}
    Devuelve: el identificador del elemento insertado si se tiene autorización (administrador o evaluador jefe)
*/
router.post('/procesess', checkUserRole('chief auditor'), processValidator, processController.create_process);

// /*
//     GET /procesess/:id
//     Contenido de la solicitud: {user: id, process: id}
//     Devuelve: el proceso de negocio
// */
router.get('/procesess/:id', processController.get_process);

// /*
//     GET /procesess/:id/organization
//     Contenido de la solicitud: {user: id, process: id}
//     Devuelve: la organizacion asociada al proceso de negocio
// */
router.get('/procesess/:id/organization', processController.get_organization_from_process);

// /*
//     GET /procesess/:id/indicators
//     Contenido de la solicitud: {user: id, process: id}
//     Devuelve: los indicadores asociados al proceso de negocio
// */
router.get('/procesess/:id/indicators', processController.get_indicators_from_process);

// /*
//     DELETE /procesess/:id
//     Contenido de la solicitud: {user :id, procesess: id}
//     Devuelve: el identificador del elemento borrado si se tiene autorización
// */
// router.delete('/procesess/:id', checkUserRole('chief auditor'), processController.delete_organization);

// /*
//     PUT /procesess/:id
//     Contenido de la solicitud: {user: id, organization: organization}
//     Devuelve: el identificador del elemento modificado si se tiene autorización
// */
// router.put('/procesess/:id', checkUserRole('chief auditor'), organizationsValidator, processController.update_organization);

// /*
//     DELETE /procesess
//     Contenido de la solicitud: {user: id, organizationIds: [id1, id2, id3, ...]}
//     Devuelve: los identificadores de los elementos borrados si se tiene autorización
// */
// router.delete('/procesess', checkUserRole('chief auditor'), processController.delete_all_organizations);

module.exports = router;