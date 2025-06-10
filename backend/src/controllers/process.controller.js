const Processes = require('../models/process.model.js');
const Indicators = require('../models/indicator.model.js');
const Factors = require('../models/factor.model.js');
const Organizations = require('../models/organization.model.js');
const ProcessIndicatorFactor = require('../models/process_indicator_factor.model.js');

const sequelize = require('../config/sequelize.js');
const handleValidation = require('../validators/handleValidations.js');

async function get_processes(req, res) {
    try {
        const processes = await Processes.findAll();
        for (proc of processes) {
            proc.dataValues.indicators = await get_indicators_and_factors_by_process(proc.id);
        }
        res.status(200).json(processes);
    } catch (error) {
        console.error('Error fetching processes:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
}

async function get_process(req, res) {

    const { id } = req.params;

    try {
        const process = await Processes.findOne({ where: { id } });
        if (!process) {
            return res.status(404).json({ error: 'Process not found' });
        }
        process.dataValues.indicators = await get_indicators_and_factors_by_process(id);
        res.status(200).json(process);
    } catch (error) {
        console.error('Error fetching process:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
}

async function create_process(req, res) {

    if (handleValidation(req, res)) return;

    const { name, description, type, map, responsible, indicators } = req.body;

    if (indicators.length < 3) {
        return res.status(400).json({
            errors: { indicators: 'At least 3 indicators are required to create a process.' },
        });
    }

    const factId = indicators[0].factor;
    const orgId = await Factors.findOne({ where: { id: factId }, attributes: ['organizationId'] });

    for (const indicator of indicators) {
        if (!indicator.id || !indicator.factor) {
            return res.status(400).json({
                errors: { indicators: 'Each indicator must have an id and a factorId.' },
            });
        }
        const orgIdForEachFactor = await Factors.findOne({ where: { id: indicator.factor }, attributes: ['organizationId'] });

        if (orgId.organizationId !== orgIdForEachFactor.organizationId) {
            return res.status(400).json({
                errors: { indicators: 'All factors must belong to the same organization.' },
            });
        }
    }

    const transaction = await sequelize.transaction();

    try {
        const existingProcess = await Processes.findOne({ where: { name } });
        if (existingProcess) {
            return res.status(406).json({
                message: 'Process already exists',
            });
        }

        const newProcess = await Processes.create(
            { name, description, type, map, responsible },
            { transaction }
        );

        for (const indicator of indicators) {
            await ProcessIndicatorFactor.create(
                {
                    process: newProcess.id,
                    indicator: indicator.id,
                    factor: indicator.factor,
                },
                { transaction }
            );
        }

        await transaction.commit();

        res.status(201).json({
            id: newProcess.id,
            message: 'Process created successfully',
        });
    } catch (error) {
        await transaction.rollback();
        console.error('Error creating process:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
}

async function update_process(req, res) {

    if (handleValidation(req, res)) return;

    const { id } = req.params;
    const { name, description, type, map, responsible, indicators } = req.body;

    if (indicators.length < 3) {
        return res.status(400).json({
            errors: { indicators: 'At least 3 indicators are required to update a process.' },
        });
    }

    const factId = indicators[0].factor;
    const orgId = await Factors.findOne({ where: { id: factId }, attributes: ['organizationId'] });

    for (const indicator of indicators) {
        if (!indicator.id || !indicator.factor) {
            return res.status(400).json({
                errors: { indicators: 'Each indicator must have an id and a factorId.' },
            });
        }
        const orgIdForEachFactor = await Factors.findOne({ where: { id: indicator.factor }, attributes: ['organizationId'] });

        if (orgId.organizationId !== orgIdForEachFactor.organizationId) {
            return res.status(400).json({
                errors: { indicators: 'All factors must belong to the same organization.' },
            });
        }
    }

    const transaction = await sequelize.transaction();

    try {
        const existingProcess = await Processes.findOne({ where: { id } });
        if (!existingProcess) {
            return res.status(404).json({ error: 'Process not found' });
        }

        existingProcess.name = name;
        existingProcess.description = description;
        existingProcess.type = type;
        existingProcess.map = map;
        existingProcess.responsible = responsible;

        await existingProcess.save({ transaction });

        await ProcessIndicatorFactor.destroy({ where: { process: id }, transaction });

        for (const indicator of indicators) {
            await ProcessIndicatorFactor.create(
                {
                    process: id,
                    indicator: indicator.id,
                    factor: indicator.factor,
                },
                { transaction }
            );
        }

        await transaction.commit();

        res.status(200).json({
            message: 'Process updated successfully',
        });
    } catch (error) {
        await transaction.rollback();
        console.error('Error updating process:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
}

async function delete_process(req, res) {

    const { id } = req.params;

    const transaction = await sequelize.transaction();

    try {
        const process = await Processes.findOne({ where: { id }, transaction });
        if (!process) {
            return res.status(404).json({ error: 'Process not found' });
        }

        const processInAudits = await AuditProcess.findOne({ where: { process: id }, transaction });
        if (processInAudits.length > 0) {
            return res.status(400).json({ error: 'Cannot delete process because it is associated with one or more audits' });
        }

        await ProcessIndicatorFactor.destroy({ where: { process: id }, transaction });
        await Processes.destroy({ where: { id } , transaction});

        await transaction.commit();

        res.status(200).json({ message: 'Process deleted successfully' });
    } catch (error) {
        await transaction.rollback();
        console.error('Error deleting process:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
}

async function delete_processes(req, res) {

    const { ids } = req.body;

    if (!Array.isArray(ids) || ids.length === 0) {
        return res.status(400).json({ error: 'Invalid request: ids must be a non-empty array' });
    }

    const transaction = await sequelize.transaction();

    try {
        // Buscar los procesos existentes
        const processes = await Processes.findAll({ where: { id: ids }, transaction });
        const foundIds = processes.map(proc => proc.id);
        const notFoundIds = ids.filter(id => !foundIds.includes(id));

        // Si no se encuentra ningun id
        if (foundIds.length === 0) {
            return res.status(404).json({ error: 'No processes found for the provided ids' });
        }

        const rowWithProcesses = await AuditProcess.findAll({ where: { process: foundIds }, transaction });
        const notPossibleToDeleteIds = rowWithProcesses.map(row => row.process);
        const foundIdsFiltered = foundIds.filter(id => !notPossibleToDeleteIds.includes(id));

        if (foundIdsFiltered.length === 0) {
            return res.status(400).json({
                error: 'Cannot delete processes because they are associated with one or more audits',
            });
        }

        // Si se encuentran algunos, entonces se eliminan
        if (foundIdsFiltered.length > 0) {
            await ProcessIndicatorFactor.destroy({ where: { process: foundIdsFiltered }, transaction });
            await Processes.destroy({ where: { id: foundIdsFiltered }, transaction });
        }

        await transaction.commit();

        if (notFoundIds.length > 0) {
            res.status(200).json({
                message: 'Some processes were not found',
                deletedIds: foundIdsFiltered,
                notFoundIds: notFoundIds,
                notPossibleToDelete: notPossibleToDeleteIds,
            });
        } else {
            res.status(200).json({message: 'Processes deleted successfully',});
        }

    } catch (error) {
        await transaction.rollback();
        console.error('Error deleting processes:', error);
        res.status(500).json({ error: 'Internal server error' });
    }    

}

async function get_organization_from_process(req, res) {

    const { id } = req.params;

    try {
        const row = await ProcessIndicatorFactor.findOne({ where: { process: id }, attributes: ['factor'] });

        if (!row) {
            return res.status(404).json({ error: 'Process not found' });
        }

        const rowF = await Factors.findOne({ where: { id: row.factor }, attributes: ['organizationId'] });

        const organization = await Organizations.findOne({ where: { id: rowF.organizationId } });
        if (!organization) {
            return res.status(404).json({ error: 'Organization not found' });
        }

        res.status(200).json(organization.dataValues);

    } catch (error) {
        console.error('Error fetching organization:', error);
        res.status(500).json({ error: 'Internal server error' });
    }

}

async function get_indicators_from_process(req, res) {
    
    const { id } = req.params;

    try {
        const indicators = await get_indicators_and_factors_by_process(id);
        if (indicators.length === 0) {
            return res.status(404).json({ error: 'No indicators found for this process' });
        }
        res.status(200).json(indicators);
    } catch (error) {
        console.error('Error fetching indicators:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
}

async function get_indicators_and_factors_by_process(processId) {
    try {
        const rows = await ProcessIndicatorFactor.findAll({ where: { process: processId } });
        const indicators = [];
        for (const row of rows) {
            const indicator = await Indicators.findOne({ where: { id: row.indicator } });
            const factor = await Factors.findOne({ where: { id: row.factor } });
            if (indicator && factor) {
                const ind = indicator;
                ind.dataValues.factor = factor;
                indicators.push(ind);
            }
        }
        return indicators;
    } catch (error) {
        console.error('Error fetching indicators:', error);
        throw new Error();
    }
}

module.exports = {
    get_processes,
    get_process,
    create_process,
    update_process,
    delete_process,
    delete_processes,
    get_organization_from_process,
    get_indicators_from_process,
}
