const express = require('express');
const router = express.Router();

const checkUserRole = require('../utils/autorizationMildware');
const auditsValidator = require('../validators/auditsValidator');

const auditController = require('../controllers/auditController');

/* 
    GET /audits
    Devuelve: listado de auditorias
*/
router.get('/audits', auditController.get_all_audits);

/*
    POST /audits
    Contenido de la solicitud: {user: id, auditoria: auditoria}
    Devuelve: el identificador del elemento insertado si se tiene autorización (administrador o evaluador jefe)
*/
router.post('/audits', checkUserRole('chief auditor'), auditsValidator, auditController.create_audit);

/*
    POST /audits/id/evaluation
    Contenido de la solicitud: {user: id, procesos_de_negocio: {}, relaciones: {}}
*/
router.post('/audits/:id/evaluation', auditsValidator, auditController.evaluate_audit);

/*
    GET /audits/:id
    Contenido de la solicitud: {user: id, auditoria: id}
    Devuelve: la auditoria si se tienen autorización
*/
router.get('/audits/:id', checkUserRole('evaluator auditor'), auditController.get_audit);

/*
    DELETE /audits/:id
    Contenido de la solicitud: {user :id, auditoria: id}
    Devuelve: el identificador del elemento borrado si se tiene autorización
*/
// router.delete('/audits/:id', checkUserRole('chief auditor'), auditController.delete_audit);

/*
    PUT /audits/:id
    Contenido de la solicitud: {user: id, auditoria: auditoria}
    Devuelve: el identificador del elemento modificado si se tiene autorización
*/
// router.put('/audits/:id', checkUserRole('chief auditor'), auditController.update_audit);

/*
    DELETE /audits
    Contenido de la solicitud: {user: id, auditsIds: [id1, id2, id3, ...]}
    Devuelve: los identificadores de los elementos borrados si se tiene autorización
*/
// router.delete('/audits', checkUserRole('chief auditor'), auditController.delete_all_audits);

module.exports = router;