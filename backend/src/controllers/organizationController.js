const organizationRepository = require('../repositories/organizationRepository');
const factorRepository = require('../repositories/factorRepository');
const { validationResult } = require('express-validator');
const Organization = require('../models/organization');

async function create_organization(req, res) {

    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        console.log("\x1b[31m%s\x1b[0m", `[organizationController] Organization not added: there are errors in atributes ${errors.array()}`);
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

    if (totalLengthG > 1000) {
        errorG = true;
        customMessage += 'Goals are too long. ';
        customFields.push('goals');
    }

    const totalLengthF = organization.factors.reduce((sum, item) => {
        return sum + item.length;
    }, 0);

    if (totalLengthF > 1000) {
        errorF = true;
        customMessage += 'Factors are too long.';
        customFields.push('factors');
    }

    if (errorG || errorF) {
        return res.status(406).json({ message: customMessage, fields: customFields });
    }

    try {

        const existingOrganization = await organizationRepository.getByName(organization.name);

        if (existingOrganization != undefined) {
            console.log("\x1b[31m%s\x1b[0m", `[organizationController] Organization not added: invalid name's organization`)
            return res.status(406).json({ title: 'Create Organization', message: "Error: invalid name's organization", fields: ['name'] });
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
        console.log("\x1b[34m%s\x1b[0m", `[organizationController] The organization doesn't exists in app db. Creating organization...`)
        const organizationId = await organizationRepository.add(newOrganization);

        if (organizationId == null) {
            console.log("\x1b[31m%s\x1b[0m", `[organizationController] Organization not added: an error has occurred adding the organization with name ${organization.name} in the app db`)
            return res.status(406).json({ title: 'Create Organization', message: "Error: invalid name's organization", fields: ['name'] });
        }

        for (const factor of organization.factors) {
            var response = null;

            console.log("\x1b[34m%s\x1b[0m", `[organizationController] Creating critical factor...`)
            response = await factorRepository.add(factor, organizationId);

            var error = false;
            if (response == null) {
                error = true;
                console.log("\x1b[31m%s\x1b[0m", `[organizationController] Critical factor not added: an error has ocurred adding the critical factor ${factor} in the app db`);
                break;
            }
        }

        if (!error) {
            return res.status(201).json({ title: 'Create Organization', message: 'Organization created successfully', id: organizationId });
        } else {
            console.log("\x1b[34m%s\x1b[0m", `[organizationController] Error in app db. Removing organization...`)
            const removedOrg = await organizationRepository.remove(organizationId);
            return res.status(406).json({ message: "Error: invalid critical factors", fields: ['factors'] });
        }
    } catch (error) {
        console.log("\x1b[31m%s\x1b[0m", `[organizationController] Error in app db ${error}`)
        return res.status(500).json({ message: 'Server error' });
    }
}

async function get_all_organizations(req, res) {
    try {

        const organizations = await organizationRepository.getAll();

        for (const organization of organizations) {
            let cf = [];
            console.log("\x1b[34m%s\x1b[0m", `[organizationController] Getting critical factors from organization with id = ${organization.id} ...`)
            const factors = await factorRepository.getNameByOrganization(organization.id);
            const names = factors.map(factor => factor.name);
            cf.push(...names);
            organization.factors = cf.join(";");
        }

        return res.status(200).json({ title: 'All Organizations', message: 'Organizations fetched successfully', organizations: organizations });
    } catch (error) {
        console.log("\x1b[31m%s\x1b[0m", `[organizationController] Error in the server ${error}`)
        return res.status(500).json({ message: 'Error in the server' });
    }
}

async function get_organization(req, res) {
    const { id } = req.params;

    try {

        const organization = await organizationRepository.getById(id);

        if (!organization) {
            return res.status(404).json({ title: 'Get Organization', message: 'Organization not found' });
        }

        let cf = [];
        const factors = await factorRepository.getNameByOrganization(organization.id);
        console.log("\x1b[34m%s\x1b[0m", `[organizationController] Getting critical factors from organization with id = ${organization.id} ...`)
        const names = factors.map(factor => factor.name);
        cf.push(...names);
        organization.factors = cf.join(";");

        return res.status(200).json({ title: 'Get Organization', message: 'Organization fetched successfully', organization: organization });
    } catch (error) {
        console.log("\x1b[31m%s\x1b[0m", `[organizationController] Error in app db ${error}`)
        return res.status(500).json({ message: 'Error in the server' });
    }
}

async function update_organization(req, res) {

    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    const { organization } = req.body;

    if (organization.factors.length == 0) {
        return res.status(406).json({ message: "Error: invalid critical factors", fields: ['factors'] });
    }

    try {

        const existingOrganization = await organizationRepository.getByName(organization.name);
        if (existingOrganization != undefined && existingOrganization.id != organization.id) {
            return res.status(406).json({ title: 'Create Organization', message: "Error: invalid name's organization", fields: ['name'] });
        }

        organization.goals = organization.goals.join(";");
        const copyFactors = [...organization.factors];
        delete organization.factors;
        const idOrganizationUpdated = await organizationRepository.update(organization);

        const factorsOrg = await factorRepository.getIdByOrganization(organization.id);

        for (const factor of factorsOrg) {
            await factorRepository.remove(factor.id);
        }

        for (const fc of copyFactors) {
            await factorRepository.add(fc, organization.id);
        }

        return res.status(202).json({ title: 'Update Organization', message: 'Organization updated successfully', id: idOrganizationUpdated });

    } catch (error) {
        console.log("\x1b[31m%s\x1b[0m", `[organizationController] Error in app db ${error}`)
        return res.status(500).json({ message: 'Error in the server' });
    }

}

async function delete_organization(req, res) {
    const { id } = req.params;
    try {
        const existOrg = await organizationRepository.getById(id);
        if (existOrg == undefined) {
            return res.status(404).json({ title: 'Remove Organization', message: 'Organization not found' });
        }

        const factorsOrg = await factorRepository.getIdByOrganization(id);

        console.log("\x1b[34m%s\x1b[0m", `[organizationController] Removing critical factors from organization with id = ${id} ...`)
        
        for (const factor of factorsOrg) {
            await factorRepository.remove(factor.id);
        }

        const removed = await organizationRepository.remove(id);

        return res.status(200).json({ title: 'Remove Organization', message: 'Organization removed successfully', id: removed });
    } catch (error) {
        console.log("\x1b[31m%s\x1b[0m", `[organizationController] Error in app db ${error}`)
        return res.status(500).json({ message: 'Error in the server' });
    }
}

async function delete_all_organizations(req, res) {

    const { organizations } = req.body;

    if (organizations == undefined || organizations.length == 0) {
        return res.status(500).json({ title: 'Remove selected organizations', message: "Any organization selected" });
    }
    try {
        var notRemoved = [...organizations];
        i = 0;
        for (const organization of organizations) {
            const existOrg = await organizationRepository.getById(organization.id);
            var response = null;
            if (existOrg != undefined) {

                const factorsOrg = await factorRepository.getIdByOrganization(organization.id);

                console.log("\x1b[34m%s\x1b[0m", `[organizationController] Removing critical factors from organization with id = ${organization.id} ...`)
                
                for (const factor of factorsOrg) {
                    await factorRepository.remove(factor.id);
                }

                response = await organizationRepository.remove(organization.id);
            }
            if (response != null) {
                notRemoved.splice(i, 1);
            } else {
                i++;
            }
        }
        if (Object.keys(notRemoved).length == 0) {
            return res.status(200).json({ title: 'Remove selected organizations', message: 'Organizations removed successfully' });
        } else {
            return res.status(406).json({ title: 'Remove selected organizations', message: "It's not possible to remove some organizations", organizations: notRemoved });
        }
    } catch (error) {
        console.log("\x1b[31m%s\x1b[0m", `[organizationController] Error in app db ${error}`)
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
