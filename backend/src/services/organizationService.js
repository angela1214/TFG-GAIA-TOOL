const organizationRepository = require('../repositories/organizationRepository');
const Organization = require('../models/organization');

async function createOrganization(name, description, country, sector, rangeEmployees, website, goals, factors, owner) {
    // Verificamos si la organización ya existe
    const existingOrganization = await organizationRepository.getByName(name, owner);
    if (existingOrganization) {
        return null; // Si ya existe, devolvemos null
    }

    // Creamos la nueva organización
    const newOrganization = new Organization(name, description, country, sector, rangeEmployees, website, goals, factors);
    
    /*

    // VER SI DESDE EL SERVICIO COMVIENE LANZAR LA EXCEPCION O HACER UNA CLASE DE EXCEPCIONES Y QUE SE LANCE, 
    // VER EL TEMA DE EXCEPCIONES DE REPOSITORIO PARA NO TENER QUE COMPROBAR ESTO

    */
   
    if (newOrganization.goals.length > 1000){
        return -1;
    }
    if (newOrganization.factors.length > 1000){
        return -1;
    }
    // Llamamos al repositorio para agregar la nueva organización
    const organizationId = await organizationRepository.add(newOrganization, owner);
    return organizationId; // Retornamos el ID de la nueva organización
}

async function getAllOrganizations(owner) {
    const organizations = await organizationRepository.getAll(owner);
    return organizations;
}

async function getOrganizationById(id) {
    const organization = await organizationRepository.getById(id);
    return organization;
}

module.exports = {
    createOrganization,
    getAllOrganizations,
    getOrganizationById
};
