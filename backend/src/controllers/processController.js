const processRepository = require('../repositories/processRepository');
const factorRepository = require('../repositories/factorRepository');
const indicatorAppRepository = require('../repositories/indicatorAppRepository');
const organizationRepository = require('../repositories/organizationRepository');

const { validationResult } = require('express-validator');
const Process = require('../models/process');

async function get_all_procesess(req, res) {
    try {

        const procesess = await processRepository.getAll();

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
    console.log(req)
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

        const newProcess = new Process(process.name, process.description, process.type, null, process.responsible);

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

async function get_process(req, res) {
    const { id } = req.params;

    try {

        const process = await processRepository.getById(id);

        if (!process) {
            return res.status(404).json({
                title: 'Get Process',
                message: 'process not found'
            });
        }

        let indicators = await processRepository.get_indicators_by_processId(id);

        console.log("Getting data indicators", indicators, "related with process with id = ", id, "from app db")

        return res.status(200).json({
            title: 'Get Process',
            message: 'Business process fetched successfully',
            process: process
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Error in the server' });
    }
}


/* 
    Función para obtener la organización asociada a un proceso de negocio, que ha sido asociada al elegir 
    los factores críticos de éxito (definidos en la organizacion) en la creación del proceso de negocio
*/
async function get_organization_from_process(req, res) {
    const {id} = req.params;
    
    if (id != undefined && id != null){
        var indicators = await processRepository.get_indicators_by_processId(id);
        if (indicators.length != 0){
            console.log(indicators)
            var indId = indicators[0]["indicator"];
            console.log(indId)
            var ind = await indicatorAppRepository.getById(indId);
            console.log(ind)
            var factor = await factorRepository.getById(ind.criticalFactorID);
            if (factor != undefined){
                var org = await organizationRepository.getById(factor.organization);
                if (org != undefined){
                    return res.status(200).json({
                        title: "Get organization's business process",
                        organization: org.name,
                    });
                }
            }
        }
    }
}

/* Función para obtener los indicadores asociados a un proceso de negocio */
async function get_indicators_from_process(req, res) {
    const {id} = req.params;
    
    if (id != undefined && id != null){
        var indicators = await processRepository.get_indicators_by_processId(id);
        if (indicators.length != 0){
            return res.status(200).json({
                title: "Get indicators's business process",
                indicators: indicators,
            });
        }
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
    get_process,
    get_organization_from_process,
    get_indicators_from_process,
    update_organization,
    delete_organization,
    delete_all_organizations,
};
