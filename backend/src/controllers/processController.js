const processRepository = require('../repositories/processRepository');
const factorRepository = require('../repositories/factorRepository');
const indicatorAppRepository = require('../repositories/indicatorAppRepository');
const { validationResult } = require('express-validator');
const Process = require('../models/process');

async function get_all_procesess(req, res) {
    try {

        const procesess = await processRepository.getAll();
      
        // for (const process of procesess){
        //     let indicators = []
        //     const 
        // }

        return res.status(200).json({
            title: 'All Business Procesess',
            message: 'Business procesess fetched successfully',
            procesess: procesess
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Error in the server' });
    }
}

async function create_process(req, res) {

    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        console.error("Process not added: there are errors in atributes ", errors.array());
        return res.status(400).json({ errors: errors.array() });
    }

    const { process } = req.body;
    
    try {
        // Crear el proceso de negocio
        const existingBussinessProcess = await processRepository.getByName(process.name);
        
        if (existingBussinessProcess != undefined) {
            return res.status(406).json({ 
                title: 'Create Process',
                message: "Error: invalid name's business process",
                fields: ['name'],
            });
        }

        const newProcess = new Process(process.name, process.type, process.map, process.responsible);

        const processId = await processRepository.add(newProcess);

        if (processId == null){
            console.error("Process not added: an error has occurred adding the process with name ", process.name," in the database");
            return res.status(406).json({ 
                title: 'Create Process',
                message: "Error: invalid name's process",
                fields: ['name'],
            });
        }

        console.log("Process added in app db with id = ", processId);

        for (const ind of process.indicators){
            try {
                // Hay que meter en cada indicador el id del factor critico
                const indicator = await indicatorAppRepository.getById(ind.id);

                const idIndicatorIdUpdated = await indicatorAppRepository.update(indicator.name, indicator.indID, ind.factor.id, indicator.id);

                // Hay que meter en la tabla intermedia process_indicator el id del proceso y el id indicador    
                try {
                    const table_int = await processRepository.add_process_indicator(ind.id, processId);
                } catch (error) {
                    await processRepository.remove(processId);
                    await indicatorAppRepository.update(indicator.name, indicator.indID, null, indicator.id);
                    console.error("Process not added: an error has occurred adding the process with name", process.name,"in the database");
                    return res.status(400).json({ 
                        title: 'Create Process',
                        message: "Error: invalid factor selected with name " + ind.factor.name,
                        fields: ['indicators'],
                    });
                }             
            } catch (error){
                await processRepository.remove(processId);
                console.error("Process not added: an error has occurred adding the process with name ", process.name," in the database");
                return res.status(400).json({ 
                    title: 'Create Process',
                    message: "Error: invalid indicator with name " + ind.name,
                    fields: ['indicators'],
                });
            }
        }
        return res.status(201).json({
            title: 'Create Bussiness Process',
            message: 'Process created successfully',
            id: processId,
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Server error' });
    }
}

async function get_organization(req, res) {
    const { id } = req.params;

    try {

        const organization = await processRepository.getById(id);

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
        
        const existingOrganization = await processRepository.getByName(organization.name);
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
        const idOrganizationUpdated = await processRepository.update(organization);

        const factorsOrg = await factorRepository.getIdByOrganization(organization.id);

        for(const factor of factorsOrg){
            console.log(factor);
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
        const existOrg = await processRepository.getById(id);
        if (existOrg == undefined){
            return res.status(404).json({ 
                title: 'Remove Organization',
                message: 'Organization not found',
            });
        }

        const removed = await processRepository.remove(id);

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
            const existOrg = await processRepository.getById(organization.id);
            var response = null;
            if (existOrg != undefined){
                response = await processRepository.remove(organization.id);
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
    get_all_procesess,
    create_process,

    get_organization,
    update_organization,
    delete_organization,
    delete_all_organizations,
};
