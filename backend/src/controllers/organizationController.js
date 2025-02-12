const organizationRepository = require('../repositories/organizationRepository');
const { validationResult } = require('express-validator');
const Organization = require('../models/organization');

async function create_organization(req, res) {

    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    const { organization } = req.body;
    
    try {
        
        const existingOrganization = await organizationRepository.getByName(organization.name);
        if (existingOrganization) {
            return res.status(406).json({ 
                title: 'Create Organization',
                message: "Error: invalid name's organization",
                fields: ['name'],
            });
        }

        const newOrganization = new Organization(
            organization.name, 
            organization.description, 
            organization.country, 
            organization.sector, 
            organization.rangeEmployees, 
            organization.website, 
            organization.goals, 
            organization.factors
        );
            
        // Llamamos al repositorio para agregar la nueva organización
        const organizationId = await organizationRepository.add(newOrganization);

        if (organizationId == null) {
            return res.status(406).json({ 
                title: 'Create Organization',
                message: "Error: invalid name's organization",
                fields: ['name'],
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

async function get_all_organizations(req, res) {
    try {

        const organizations = await organizationRepository.getAll();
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

async function get_organization(req, res) {
    const { id } = req.params;

    try {

        const organization = await organizationRepository.getById(id);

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

async function update_organization(req, res) {
    
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    const { organization } = req.body;    

    try {
        
        const existingOrganization = await organizationRepository.getByName(organization.name);
        if (existingOrganization != undefined && existingOrganization.id != organization.id) {
            return res.status(406).json({ 
                title: 'Create Organization',
                message: "Error: invalid name's organization",
                fields: ['name'],
            });
        }
    
        organization.goals = organization.goals.join(";");
        organization.factors = organization.factors.join(";");
        const idOrganizationUpdated = await organizationRepository.update(organization);

        return res.status(202).json({
            title: 'Update Organization',
            message: 'Organization updated successfully',
            id: idOrganizationUpdated,
        });

    } catch (error){
        console.error(error);
        return res.status(500).json({ message: 'Error in the server' });
    }

}

async function delete_organization(req, res) {
    const { id } = req.params;
    try {
        const existOrg = await organizationRepository.getById(id);
        if (existOrg == undefined){
            return res.status(404).json({ 
                title: 'Remove Organization',
                message: 'Organization not found',
            });
        }

        const removed = await organizationRepository.remove(id);

        return res.status(200).json({
            title: 'Remove Organization',
            message: 'Organization removed successfully',
            id: removed,
        });
    } catch (error) {
        console.log(error)
    }
}

async function delete_all_organizations(req, res){

    const { organizations } = req.body;

    if (organizations == undefined || organizations.length == 0){
        return res.status(500).json({
            title: 'Remove selected organizations',
            message: "Any organization selected",
        });
    }
    try {
        var notRemoved = [...organizations];
        i=0;
        for (const organization of organizations){
            const existOrg = await organizationRepository.getById(organization.id);
            var response = null;
            if (existOrg != undefined){
                response = await organizationRepository.remove(organization.id);
            }
            if (response != null) {
                notRemoved.splice(i, 1);
            } else {
                i++;
            }
        }
        if (Object.keys(notRemoved).length == 0){
            return res.status(200).json({
                title: 'Remove selected organizations',
                message: 'Organizations removed successfully',
            });
        } else {
            return res.status(406).json({
                title: 'Remove selected organizations',
                message: "It's not possible to remove some organizations",
                organizations: notRemoved,
            });
        }
    } catch (error) {
        return res.status(500).json({ message: 'Error in the server' });
    }
}

module.exports = {
    create_organization,
    get_all_organizations,
    get_organization,
    update_organization,
    delete_organization,
    delete_all_organizations,
};
