const express = require('express');
const router = express.Router();

const checkUserRole = require('../utils/autorizationMildware');
const organizationsValidator = require('../validators/organizationsValidators');

const organizationController = require('../controllers/organizationController');

/* 
    GET /organizations
    Devuelve: listado de organizaciones
*/
router.get('/organizations', organizationController.get_all_organizations);

/*
    POST /organizations
    Contenido de la solicitud: {user: id, organization: organization}
    Devuelve: el identificador del elemento insertado si se tiene autorización (administrador o evaluador jefe)
*/
router.post('/organizations', checkUserRole('chief auditor'), organizationsValidator, organizationController.create_organization);

// /*
//     GET /organizations/:id
//     Contenido de la solicitud: {user: id, organization: id}
//     Devuelve: el indicador si se tienen autorización
// */
router.get('/organizations/:id', checkUserRole('chief auditor'), organizationController.get_organization);

// /*
//     DELETE /organizations/:id
//     Contenido de la solicitud: {user :id, organizations: id}
//     Devuelve: el identificador del elemento borrado si se tiene autorización
// */
router.delete('/organizations/:id', checkUserRole('chief auditor'), organizationController.delete_organization);

// /*
//     PUT /organizations/:id
//     Contenido de la solicitud: {user: id, organization: organization}
//     Devuelve: el identificador del elemento modificado si se tiene autorización
// */
router.put('/organizations/:id', checkUserRole('chief auditor'), organizationsValidator, organizationController.update_organization);

// /*
//     DELETE /organizations
//     Contenido de la solicitud: {user: id, organizationIds: [id1, id2, id3, ...]}
//     Devuelve: los identificadores de los elementos borrados si se tiene autorización
// */
router.delete('/organizations', checkUserRole('chief auditor'), organizationController.delete_all_organizations);

module.exports = router;