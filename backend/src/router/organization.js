const express = require('express'); // Framework Express para construir la API
const router = express.Router(); // Crea un enrutador para manejar las rutas
const organizationController = require('../controllers/organizationController'); // Importa el controlador de organizaciones

/*
    ENDPOINTS
*/

// Crear organizacion
router.post('/client/:owner/organization', organizationController.createOrganization);

// Borrar organizacion
//router.delete('/client/:owner/organization/:id', organizationController.removeOrganization);

// Actualizar organizacion
router.get('/client/:owner/organization/:id', organizationController.getOrganizationById);
//router.put('/client/:owner/organization/:id', organizationController.updateOrganization);

// Obtener todas las organizaciones de un propietario
router.get('/client/:owner/organizations', organizationController.getAllOrganizations);

module.exports = router;