const express = require('express');
const router = express.Router();

const checkUserRole = require('../utils/autorizationMildware');
const processValidator = require('../validators/processValidators');

const processController = require('../controllers/processController');

/* 
    GET /procesess
    Devuelve: listado de procesos de negocio
*/
router.get('/procesess', processController.get_all_procesess);

/*
    POST /procesess
    Contenido de la solicitud: {user: id, organization: organization}
    Devuelve: el identificador del elemento insertado si se tiene autorización (administrador o evaluador jefe)
*/
// router.post('/procesess', checkUserRole('chief auditor'), organizationsValidator, processController.create_organization);

// /*
//     GET /procesess/:id
//     Contenido de la solicitud: {user: id, organization: id}
//     Devuelve: el indicador si se tienen autorización
// */
// router.get('/procesess/:id', checkUserRole('chief auditor'), processController.get_organization);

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