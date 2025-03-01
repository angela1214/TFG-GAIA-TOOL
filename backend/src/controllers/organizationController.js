const organizationRepository = require('../repositories/organizationRepository');
const factorRepository = require('../repositories/factorRepository');
const { validationResult } = require('express-validator');
const Organization = require('../models/organization');

async function create_organization(req, res) {

    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        console.error("Organization not added: there are errors in atributes ", errors.array());
        return res.status(400).json({ errors: errors.array() });
    }

    const { organization } = req.body;

    var errorG = false;
    var errorF = false;
    customMessage = '';
    customFields = [];

    const totalLengthG = organization.goals.reduce((sum, item) => {
        return sum + item.length;
    }, 0);
    console.log("Goals: ", totalLengthG)

    if (totalLengthG > 1000) {
        errorG = true;
        customMessage += 'Goals are too long. ';
        customFields.push('goals');
    }

    const totalLengthF = organization.factors.reduce((sum, item) => {
        return sum + item.length;
    }, 0);
    console.log("Factors: ", totalLengthF)

    if (totalLengthF > 1000) {
        errorF = true;
        customMessage += 'Factors are too long.';
        customFields.push('factors');
    }

    if (errorG || errorF){
        return res.status(406).json({ 
            message: customMessage,
            fields: customFields,
        });
    }

    try {
        
        const existingOrganization = await organizationRepository.getByName(organization.name);

        if (existingOrganization != undefined) {
            console.error("Organization not added: invalid name's organization")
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
        );
            
        // Llamamos al repositorio para agregar la nueva organización
        const organizationId = await organizationRepository.add(newOrganization);

        if (organizationId == null) {
            console.error("Organization not added: an error has occurred adding the organization with name ", organization.name," in the database")
            return res.status(406).json({ 
                title: 'Create Organization',
                message: "Error: invalid name's organization",
                fields: ['name'],
            });
        }

        console.log("Organization added in app db with id = ", organizationId);

        for (const factor of organization.factors){
            var existsFact = undefined;
            existsFact = await factorRepository.getByName(factor, organizationId);
            var response = null;
        
            if (existsFact == undefined){
                response = await factorRepository.add(factor, organizationId);
            }
            var error=false;
            if (response==null) {
                error=true;
                console.error("Critical factor not added: an error has ocurred adding the critical factor {", factor, "} in the database");
                break;
            } else {
                console.log("Critical factor added in app db with id = ", response);
            }
        } 

        if (error){
            const removedOrg = await organizationRepository.remove(organizationId);
            if (removedOrg != undefined){
                console.log("Organization with id = ", organizationId, "removed successfully");
            } else {
                console.log("Organization with id = ", organizationId, "not removed");
            }
        }
        if (!error) {
            return res.status(201).json({
                title: 'Create Organization',
                message: 'Organization created successfully',
                id: organizationId,
            });
        } else {
            return res.status(406).json({ 
                message: "Error: invalid critical factors",
                fields: ['factors'],
            });
        }


    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Server error' });
    }
}

async function get_all_organizations(req, res) {
    try {

        const organizations = await organizationRepository.getAll();
        
        console.log("Getting data organizations from app db")

        for (const organization of organizations){
            let cf = [];
            const factors = await factorRepository.getNameByOrganization(organization.id);
            console.log("Getting factors organization with id = ", organization.id,"from app db")
            const names = factors.map(factor => factor.name);
            cf.push(...names);
            organization.factors = cf.join(";");
        }
        
        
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

        console.log("Getting data organization from app db")

        let cf = [];
        const factors = await factorRepository.getNameByOrganization(organization.id);
        console.log("Getting factors organization with id = ", organization.id,"from app db")
        const names = factors.map(factor => factor.name);
        cf.push(...names);
        organization.factors = cf.join(";");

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

    if (organization.factors.length==0){
        return res.status(406).json({ 
            message: "Error: invalid critical factors",
            fields: ['factors'],
        });
    }
    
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
        const copyFactors = [...organization.factors];
        delete organization.factors;
        const idOrganizationUpdated = await organizationRepository.update(organization);

        const factorsOrg = await factorRepository.getIdByOrganization(organization.id);

        for(const factor of factorsOrg){
            await factorRepository.remove(factor.id);
        }
        
        for (const fc of copyFactors){
            await factorRepository.add(fc, organization.id);
        }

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
