const express = require('express');
const router = express.Router();
const auditController = require('../controllers/audit.controller.js');
const auditsValidator = require('../validators/audit.validator.js');
const checkUserRole = require('../utils/autorizationMildware.js');

router.get('/audits', auditController.get_all_audits);

router.post('/audits/:id/evaluation', auditsValidator, auditController.evaluate_audit);

router.post('/audits', checkUserRole('chief auditor'), auditsValidator, auditController.create_audit);

router.get('/audits/:id', checkUserRole('evaluator auditor'), auditController.get_audit);

router.delete('/audits/:id', checkUserRole('chief auditor'), auditController.delete_audit);

router.put('/audits/:id', checkUserRole('chief auditor'), auditController.update_audit);

router.delete('/audits', checkUserRole('chief auditor'), auditController.delete_all_audits);

module.exports = router;