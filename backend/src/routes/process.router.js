const express = require("express");
const router = express.Router();
const processController = require('../controllers/process.controller.js');
const checkUserRole = require('../utils/autorizationMildware.js');
const processesValidator = require('../validators/process.validator.js');

router.get('/processes', processController.get_processes);

router.get('/processes/:id/organization', checkUserRole('evaluator auditor'), processController.get_organization_from_process);

router.get('/processes/:id/indicators', checkUserRole('evaluator auditor'), processController.get_indicators_from_process);

router.post('/processes', checkUserRole('chief auditor'), processesValidator, processController.create_process);

router.get('/processes/:id', processController.get_process);

router.put('/processes/:id', checkUserRole('chief auditor'), processesValidator, processController.update_process);

router.delete('/processes', checkUserRole('chief auditor'), processController.delete_processes);

router.delete('/processes/:id', checkUserRole('chief auditor'), processController.delete_process);

module.exports = router;