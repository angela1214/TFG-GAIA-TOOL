const processRepository = require('../repositories/processRepository');
const auditRepository = require('../repositories/auditRepository');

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

        if (auditId == null){
            console.error("Audit not added: an error has occurred adding the audit with name ", audit.name," in the database");
            return res.status(406).json({ 
                title: 'Create Audit',
                message: "Error: invalid name's audit",
                fields: ['name'],
            });
        }

        console.log("Audit added in app db with id = ", auditId);

        // for (const process of audit.procesess){
        //     try {
        //         const table_int = await auditRepository.add_process_audit(process.id, auditId);
        //     } catch (error) {
        //         await auditRepository.remove(auditId);
        //         return res.status(400).json({ 
        //             title: 'Create Process',
        //             message: "Error: invalid business process selected with name " + process.name,
        //             fields: ['business process'],
        //         });
        //     }   
        // }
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
    

}

async function update_audit(req, res) {


}

async function delete_audit(req, res) {
    
    
}

async function delete_all_audits(req, res) {


}

module.exports = {
    get_all_audits,
    create_audit,
    get_audit,
    delete_audit,
    update_audit,
    delete_all_audits,
};
