const organizationService = require('../services/organizationService');

async function createOrganization(req, res) {
    const { owner } = req.params;
    const { organization } = req.body;

    // Validación de los atributos de la organización
    var fields = [];
    if (!organization.name)
        fields.push('name');
    if (!organization.country)
        fields.push('country');
    if (!organization.sector)
        fields.push('sector');
    if (!organization.website)
        fields.push('website');
    if (organization.goals.length == 0)
        fields.push('goals');
    if (organization.factors.length == 0)
        fields.push('factors');
    if (!owner)
        fields.push('owner');
    if (fields.length > 0) {
        return res.status(400).json({
            title: 'Create Organization',
            message: "Error: params required",
            fields: fields,
        });
    }

    // Llamamos al servicio para crear la organización
    try {
        const organizationId = await organizationService.createOrganization(
            organization.name, 
            organization.description, 
            organization.country, 
            organization.sector, 
            organization.rangeEmployees, 
            organization.website, 
            organization.goals,
            organization.factors, 
            owner,
        );

        if (organizationId == null) {
            return res.status(406).json({ 
                title: 'Create Organization',
                message: "Error: invalid name's organization",
                fields: ['name'],
            });
        }

        if (organizationId == -1 || organizationId == -2) {
            var field = (organizationId == -1) ? 'goals' : 'factors';
            var message = (organizationId == -1) ? 
                `Error: too much strategic goals's organization` : 
                `Error: too much critical success factor's organization`
            return res.status(406).json({ 
                title: 'Create Organization',
                message: message,
                fields: [field],
            });
        }

        return res.status(201).json({
            title: 'Create Organization',
            message: 'Organization created successfully',
            id: organizationId,
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Server error' });
    }
}

async function getAllOrganizations(req, res) {
    try {
        const { owner } = req.params;
        // Llamamos al servicio para obtener todas las organizaciones
        const organizations = await organizationService.getAllOrganizations(owner);
        return res.status(200).json({
            title: 'All Organizations',
            message: 'Organizations fetched successfully',
            organizations: organizations
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Error in the server' });
    }
}

async function getOrganizationById(req, res) {
    const { id } = req.params;

    try {
        // Llamamos al servicio para obtener una organización por su ID
        const organization = await organizationService.getOrganizationById(id);

        if (!organization) {
            return res.status(404).json({
                title: 'Get Organization',
                message: 'Organization not found'
            });
        }

        return res.status(200).json({
            title: 'Get Organization',
            message: 'Organization fetched successfully',
            organization: organization
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Error in the server' });
    }
}

module.exports = {
    createOrganization,
    getAllOrganizations,
    getOrganizationById
};
