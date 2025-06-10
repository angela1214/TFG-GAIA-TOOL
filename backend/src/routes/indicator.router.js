const express = require("express");
const router = express.Router();
const indicatorController = require('../controllers/indicator.controller.js');
const checkUserRole = require('../utils/autorizationMildware.js');
const indicatorsValidator = require('../validators/indicator.validator.js');

router.get('/indicators', indicatorController.get_indicators);

router.get('/indicators/:id', indicatorController.get_indicator);

router.post('/indicators', checkUserRole('chief auditor'), indicatorsValidator, indicatorController.create_indicator);

router.put('/indicators/:id', checkUserRole('chief auditor'), indicatorsValidator, indicatorController.update_indicator);

router.delete('/indicators/:id', checkUserRole('chief auditor'), indicatorController.delete_indicator);

router.delete('/indicators', checkUserRole('chief auditor'), indicatorController.delete_indicators);

module.exports = router;