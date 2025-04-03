const processRepository = require('../repositories/processRepository');
const auditRepository = require('../repositories/auditRepository');
const indicatorRepository = require('../repositories/indicatorRepository');

const { validationResult } = require('express-validator');
const Audit = require('../models/audit');

async function get_all_audits(req, res) {
    try {

        const audits = await auditRepository.getAll();

        // for (const process of procesess){
        //     let indicators = []
        //     const 
        // }

        return res.status(200).json({
            title: 'All Audits',
            message: 'Audit fetched successfully',
            audits: audits
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Error in the server' });
    }
}

async function create_audit(req, res) {

    const { audit } = req.body;

    try {
        // Crear auditoria
        const existingAudit = await auditRepository.getByName(audit.name);

        if (existingAudit != undefined) {
            return res.status(406).json({
                title: 'Create Audit',
                message: "Error: invalid name's audit",
                fields: ['name'],
            });
        }

        const newAudit = new Audit(audit.name, audit.description, audit.auditor, audit.manager, audit.init_date, audit.end_date, audit.frequency, audit.state, audit.organization);

        const auditId = await auditRepository.add(newAudit);

        if (auditId == null) {
            console.error("Audit not added: an error has occurred adding the audit with name ", audit.name, " in the database");
            return res.status(406).json({
                title: 'Create Audit',
                message: "Error: invalid name's audit",
                fields: ['name'],
            });
        }

        console.log("Audit added in app db with id = ", auditId);

        for (const process of audit.procesess) {
            try {
                const table_int = await auditRepository.add_process_audit(process.id, auditId);
            } catch (error) {
                await auditRepository.remove(auditId);
                return res.status(400).json({
                    title: 'Create Process',
                    message: "Error: invalid business process selected with name " + process.name,
                    fields: ['business process'],
                });
            }
        }
        return res.status(201).json({
            title: 'Create Bussiness Audit',
            message: 'Audit created successfully',
            id: auditId,
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Server error' });
    }
}

async function get_audit(req, res) {

    const { id } = req.params;

    try {
        // Get auditoria
        const audit = await auditRepository.getById(id);

        if (audit != undefined) {
            var procs = [];
            const procIds = await auditRepository.get_process_audit(id);
            for (const relationProcess of procIds) {
                const proc = await processRepository.getById(relationProcess.process);
                procs.push(proc.name);
            }
            audit.procesess = procs;
            return res.status(200).json({
                title: 'Get Audit',
                message: 'Audit fetched successfully',
                audit: audit,
            });
        } else {
            return res.status(400).json({
                title: 'Get Audit',
                message: "Error: id not found",
                fields: ['id'],
            });
        }

    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Server error' });
    }

}

async function update_audit(req, res) {


}

async function delete_audit(req, res) {


}

async function delete_all_audits(req, res) {


}

async function evaluate_audit(req, res) {

    const { id } = req.params;
    const { procesess, matrix } = req.body;

    try {

        // Comprobar lo recibido

        // Calcular autovectores
        results = {};

        for (const p of Object.keys(matrix)) {
            const m = matrix[p];
            const n = m.length; // Número de indicadores (filas o columnas)
            const proc = await processRepository.getByName(p);

            const Wi = calculateAutovectors(m); // Calculamos los autovectores Wi
            const P = calculateWeights(Wi); // Pesos

            const evaluation = {
                Wi: Wi,
                P: P,
            }

            console.log('Autovectores Wi:', Wi);
            console.log('Pesos:', P);


            results[p] = evaluation;

        }

        for (const p of Object.keys(procesess)) {
            var Ni = [];
            for (const i of Object.keys(procesess[p].indicators)){
                const ind = await indicatorRepository.getById(procesess[p].indicators[i].id);
                if (ind.goal.toLowerCase() == 'maximize') {
                    var n = procesess[p].indicators[i].real_value / procesess[p].indicators[i].ideal_value;
                    if (n > 1) n = 1;
                    Ni.push(n);
                } else if (ind.goal.toLowerCase() == 'minimize') {
                    var n = procesess[p].indicators[i].ideal_value / procesess[p].indicators[i].real_value;
                    if (n > 1) n = 1;
                    Ni.push(n);
                }
            }
            results[procesess[p].name]['Ni'] = Ni;

            var I = [];
            const sum = results[procesess[p].name]['P'].reduce((acc, w, index) => acc + w * Ni[index], 0);
            I.push(sum);
            results[procesess[p].name]['I'] = I;

            console.log('Vectores normalizados:', Ni);
            console.log('Indice:', I);

            console.log('-----------------------------------');
        }

        console.log("results ", results);
        return res.status(200).json({
            title: 'Evaluate Audit',
            message: 'Audit evaluated successfully',
            results: results,
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Server error' });
    }

}

function calculateAutovectors(matrix) {
    const n = matrix.length;  // Número de indicadores (filas o columnas)
    const Wi = [];  // Para almacenar los autovectores

    // Para cada columna (indicador) de la matriz
    for (let i = 0; i < n; i++) {
        let product = 1;

        // Para cada fila (relación de indicadores)
        for (let j = 0; j < n; j++) {
            if (i !== j) {
                product *= matrix[i][j];
            }
        }

        // Calcular Wi
        Wi.push(Math.pow(product, 1 / n));
    }

    return Wi;
}


function calculateWeights(W) {
    const W_sum = W.reduce((sum, val) => sum + val, 0);
    const C = W.map(w => w / W_sum);
    return C;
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
