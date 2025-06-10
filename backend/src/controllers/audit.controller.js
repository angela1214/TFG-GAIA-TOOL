
const sequelize = require('../config/sequelize.js');
const handleValidation = require('../validators/handleValidations.js');
const Audits = require('../models/audit.model.js');
const AuditProcess = require('../models/audit_process.model.js');
const Process = require('../models/process.model.js');
const Organizations = require('../models/organization.model.js');
const AuditProcessIndicator = require('../models/audit_process_indicator.model.js');
const AuditProcessMatrix = require('../models/audit_process_matrix.model.js');

async function get_all_audits(req, res) {
    try {
        const audits = await Audits.findAll();
        return res.status(200).json(audits);
    } catch (error) {
        console.error('Error fetching audits:', error);
        return res.status(500).json({ message: 'Error in the server' });
    }
}


async function get_audit(req, res) {

    const { id } = req.params;

    try {

        const audit = await Audits.findOne({ where: { id } });
        if (!audit) {
            return res.status(404).json({ error: 'Audit not found' });
        }

        let processes = await AuditProcess.findAll({ where: { audit_id: id }, attributes: ['process_id'] });
        processes = processes.map(proc => proc.process_id);
        audit.dataValues.processes = processes;

        return res.status(200).json(audit);

    } catch (error) {
        console.error('Error fetching audit:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
}

async function create_audit(req, res) {

    if (handleValidation(req, res)) return;

    const { name, description, auditor, manager, init_date, end_date, frequency, organization, processes } = req.body;

    let transaction = undefined;

    try {

        const existingAudit = await Audits.findOne({ where: { name } });
        if (existingAudit) {
            return res.status(406).json({
                message: 'Audits with this name already exists',
            });
        }

        const existingOrganization = await Organizations.findOne({ where: { id: organization } });
        if (!existingOrganization) {
            return res.status(404).json({
                message: 'Organization not found',
            });
        }

        for (proc in processes) {
            const processExists = await Process.findOne({ where: { id: processes[proc].id } });
            if (!processExists) {
                return res.status(404).json({
                    message: `Process with id ${processes[proc].id} not found`,
                });
            }
        }

        const validFrequencies = ["Daily", "Weekly", "Monthly", "Quarterly", "Annual"];
        if (!validFrequencies.includes(frequency)) {
            return res.status(400).json({ message: 'Invalid frequency value' });
        }


        transaction = await sequelize.transaction();

        const newAudit = await Audits.create({ name, description, auditor, manager, init_date, end_date, frequency, state: 'Pending', organizationId: organization }, { transaction });


        for (const proc of processes) {
            await AuditProcess.create({ audit_id: newAudit.id, process_id: proc.id }, { transaction });
        }

        await transaction.commit();

        res.status(201).json({
            id: newAudit.id,
            message: 'Audit created successfully',
        });

    } catch (error) {
        if (transaction != undefined) {
            await transaction.rollback();
        }
        console.error("Error creating audit:", error);
        return res.status(500).json({ error: 'Internal server error' });
    }

}


async function update_audit(req, res) {

    if (handleValidation(req, res)) return;

    const { id } = req.params;

    const { name, description, auditor, manager, init_date, end_date, frequency, organization, processes } = req.body;

    let transaction = undefined;

    try {
        const audit = await Audits.findOne({ where: { id } });
        if (!audit) {
            return res.status(404).json({ error: 'Audit not found' });
        }

        const validFrequencies = ["Daily", "Weekly", "Monthly", "Quarterly", "Annual"];
        if (!validFrequencies.includes(frequency)) {
            return res.status(400).json({ message: 'Invalid frequency value' });
        }

        const existingOrganization = await Organizations.findOne({ where: { organization } });
        if (!existingOrganization) {
            return res.status(404).json({
                message: 'Organization not found',
            });
        }

        for (const proc of processes) {
            const processExists = await Process.findOne({ where: { id: proc } });
            if (!processExists) {
                return res.status(404).json({
                    message: `Process with id ${proc} not found`,
                });
            }
        }

        transaction = await sequelize.transaction();

        await Audits.update(
            { name, description, auditor, manager, init_date, end_date, frequency, organization },
            { where: { id }, transaction }
        );

        // Eliminar procesos asociados
        await AuditProcess.destroy({ where: { audit_id: id }, transaction });

        // Agregar nuevos procesos
        if (processes && processes.length > 0) {
            const auditProcesses = processes.map(proc => ({ audit_id: id, process_id: proc }));
            await AuditProcess.bulkCreate(auditProcesses, { transaction });
        }

        await transaction.commit();

        return res.status(200).json({ message: 'Audit updated successfully' });

    } catch (error) {
        if (transaction != undefined) await transaction.rollback();
        console.error('Error updating audit:', error);
        return res.status(500).json({ error: 'Internal server error' });
    }
}

async function delete_audit(req, res) {

    const { id } = req.params;

    try {
        const audit = await Audits.findOne({ where: { id } });
        if (!audit) {
            return res.status(404).json({ error: 'Audit not found' });
        }

        const transaction = await sequelize.transaction();

        await Audits.destroy({ where: { id }, transaction });
        await AuditProcess.destroy({ where: { audit_id: id }, transaction });

        await transaction.commit();

        return res.status(200).json({ message: 'Audit deleted successfully' });

    } catch (error) {
        await transaction.rollback();
        console.error('Error deleting audit:', error);
        return res.status(500).json({ error: 'Internal server error' });
    }

}

async function delete_all_audits(req, res) {

    const { ids } = req.body;

    if (!Array.isArray(ids) || ids.length === 0) {
        return res.status(400).json({ error: 'Invalid request: ids must be a non-empty array' });
    }

    const transaction = await sequelize.transaction();

    try {
        // Buscar las auditorias existentes
        const audits = await Audits.findAll({ where: { id: ids }, transaction });
        const foundIds = audits.map(aud => aud.id);
        const notFoundIds = ids.filter(id => !foundIds.includes(id));

        // Si no se encuentra ningun id
        if (foundIds.length === 0) {
            return res.status(404).json({ error: 'No audits found for the provided ids' });
        }

        // Si se encentran algunos, entonces se eliminan
        if (foundIds.length > 0) {
            await Audits.destroy({ where: { id: foundIds }, transaction });
            await AuditProcess.destroy({ where: { audit_id: foundIds }, transaction });
        }

        await transaction.commit();

        if (notFoundIds.length > 0) {
            res.status(200).json({
                message: 'Some audits were not found',
                deletedIds: foundIds,
                notFoundIds: notFoundIds,
            });
        } else {
            res.status(200).json({ message: 'Audits deleted successfully' });
        }

    } catch (error) {
        await transaction.rollback();
        console.error('Error deleting audits:', error);
        return res.status(500).json({ error: 'Internal server error' });
    }

}

async function evaluate_audit(req, res) {

    const { id } = req.params;
    const { processes, matrix } = req.body;

    try {
        for (const p of Object.keys(processes)) {
            for (const i of processes[p].indicators) {
                if (typeof i.real_value !== 'number' || typeof i.ideal_value !== 'number') {
                    res.status(400).json({ error: { indicators: 'Indicators real and ideal values must be numbers' } })
                }
            }
        }
        for (const mat of Object.keys(matrix)) {
            const m = matrix[mat];
            for (const f of m) {
                for (const e of f) {
                    if (typeof e !== 'number') {
                        res.status(400).json({ error: { matrix_satty: 'The elements of Satty matrix must be numbers' } })
                    }
                }
            }
        }
    } catch (error) {
        res.status(400).json({ error: 'Invalid arguments' })
    }

    const transaction = await sequelize.transaction();

    try {

        // Normalización de los valores
        let error = '';
        let normalized_value;
        for (const p of Object.keys(processes)) {
            for (const i of processes[p].indicators) {
                if (i.goal.toLowerCase() == 'maximize') {
                    if (i.ideal_value != 0) {
                        normalized_value = i.real_value / i.ideal_value;
                        if (normalized_value > 1) normalized_value = 1;
                        i.normalized_value = normalized_value;
                    } else {
                        error = `Ilegal argument: ideal value of indicator ${i.id} cann't be 0`
                    }
                } else if (i.goal.toLowerCase() == 'minimize') {
                    if (i.real_value != 0) {
                        normalized_value = i.ideal_value / i.real_value;
                        if (normalized_value > 1) normalized_value = 1;
                        i.normalized_value = normalized_value;
                    } else {
                        error = `Ilegal argument: real value of indicator ${i.id} cann't be 0`
                    }
                }
                if (error != '') {
                    res(400).json({ error: error });
                } else {

                    relations = await AuditProcessIndicator.findAll({where:{
                        audit_id: id,
                        process_id: processes[p].id,
                        indicator_id: i.id,
                    }}, {transaction});

                    if (relations.length > 0) {
                        await AuditProcessIndicator.destroy({where:{
                            audit_id: id,
                            process_id: processes[p].id,
                            indicator_id: i.id,
                        }}, {transaction});
                    }
                    
                    await AuditProcessIndicator.create({
                        audit_id: id,
                        process_id: processes[p].id,
                        indicator_id: i.id,
                        real_value: i.real_value,
                        ideal_value: i.ideal_value,
                        normalized_value
                    }, { transaction });
                }
            }
        }

        // Cálculo de índices
        for (const p of Object.keys(matrix)) {
            const mat = matrix[p];
            let proc = processes.find(proc => proc.name === p);

            // Peso Wji
            let total = 0;
            for (const fila of mat) {
                let weight = 0;
                fila.forEach((el, index) => {
                    weight += el;
                });
                total += weight;
            }

            for (let index_f = 0; index_f < mat.length; index_f++) {
                const fila = mat[index_f];

                for (let index_c = 0; index_c < fila.length; index_c++) {
                    const el = fila[index_c];

                    proc.indicators[index_c].weight = el / total;

                    await AuditProcessMatrix.destroy(
                        { where: {
                            audit_id: parseInt(id, 10),
                            process_id: proc.id,
                            indicator1_id: proc.indicators[index_f].id,
                            indicator2_id: proc.indicators[index_c].id,
                        }, transaction},
                    )

                    await AuditProcessMatrix.create(
                    {
                        audit_id: parseInt(id, 10),
                        process_id: proc.id,
                        indicator1_id: proc.indicators[index_f].id,
                        indicator2_id: proc.indicators[index_c].id,
                        element: el
                    },
                    { transaction }
                    );
                }
            }

            // Indices
            for (const fila of mat) {
                let indiceSup = 0;
                fila.forEach((el, index) => {
                    indiceSup += proc.indicators[index].normalized_value * proc.indicators[index].weight;
                });
                proc.index = indiceSup;
            }
        }

        for (const p of Object.keys(processes)) {
            await AuditProcess.update(
                { index: processes[p].index },
                { where: { audit_id: id, process_id: processes[p].id }, transaction },
            );

            for (const i of processes[p].indicators) {
                await AuditProcessIndicator.update(
                    { weight: parseFloat(i.weight.toFixed(2)) },
                    { where: { audit_id: parseInt(id, 10), process_id: processes[p].id, indicator_id: i.id }, transaction }
                )
            }
        }

        // Calculo del coeficiente
        const process_length = processes.length;
        let indexes = 0;
        for (const p of Object.keys(processes)) {
            indexes += processes[p].index;
        }

        let coeff = indexes / process_length;
        results = {
            coefficient: coeff,
            processes: processes,
        }

        await Audits.update(
            { state: 'Done', coefficient: coeff },
            { where: { id }, transaction }
        );

        await transaction.commit();

        return res.status(200).json({ message: 'Audit evaluated successfully', results: results });

    } catch (error) {
        await transaction.rollback();
        console.error('Error evaluating audit:', error);
        return res.status(500).json({ error: 'Internal server error' });
    }

}

module.exports = {
    get_all_audits,
    create_audit,
    get_audit,
    delete_audit,
    update_audit,
    delete_all_audits,
    evaluate_audit,
};
