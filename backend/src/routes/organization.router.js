const express = require("express");
const router = express.Router();
const organizationController = require('../controllers/organization.controller.js');
const checkUserRole = require('../utils/autorizationMildware.js');
const organizationsValidator = require('../validators/organization.validator.js');

router.get('/organizations', organizationController.get_organizations);

router.get('/organizations/factors', organizationController.get_factors);

router.get('/organizations/:id', organizationController.get_organization);

router.post('/organizations', checkUserRole('chief auditor'), organizationsValidator, organizationController.create_organization);

router.put('/organizations/:id', checkUserRole('chief auditor'), organizationsValidator, organizationController.update_organization);

router.delete('/organizations/:id', checkUserRole('chief auditor'), organizationController.delete_organization);

router.get('/organizations/:id/factors', organizationController.get_factors_organization);

router.delete('/organizations', checkUserRole('chief auditor'), organizationController.delete_organizations);

module.exports = router;