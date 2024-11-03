const dimensionRepository = require('../database/dimensionRepository');
const Dimension = require('../models/dimension');

async function add(name) {
    let dimension = await dimensionRepository.get(name);
    if (dimension !== undefined) {
        return null;
    } else {
        dimensionID = await dimensionRepository.add(name);
        let dimension = new Dimension(dimensionID, name);
        return dimension;
    }
}

async function getAll() {
    let resultado = await dimensionRepository.getAll();
    console.log(resultado) // QUITAR LUEGO
    return resultado;
}

async function remove(name) { //(name, user) mas adelante implementar usuarios con distintos permisos
    let dimension = await dimensionRepository.get(name);
    if (dimension !== undefined) {
        let result = await dimensionRepository.remove(name);
        return result;
    } else {
        return null;
    }
}

async function editar(name1, name2) {
    let existe = false;
    let dmId = await dimensionRepository.getId(name1);
    let dimensiones = await dimensionRepository.getAll();
    dimensiones.forEach(dm => {
        if(dm.name==name2 && dm.id!=dmId) existe = true;
    });
    if(existe) {
        return 'El name de la dimensión ya existe';
    } else {
        let dm = await dimensionRepository.get(name1);
        let nuevo = new Dimension(name2, dm.creador);
        let editado  = await dimensionRepository.editar(nuevo, dm.id);
        return editado;
    }
}

module.exports = {
    add,
    getAll,
    remove,
    editar,
}