const indicatorRepository = require('../repositories/indicatorRepository');
const indicatorAppRepository = require('../repositories/indicatorAppRepository');
const { validationResult } = require('express-validator');
const Indicator = require('../models/indicator');

async function get_all_indicators(req, res) {
    try {
        const indicators = await sync_indicators();
        return res.status(200).json({ title: 'All Indicators', indicators: indicators });
    } catch (error) {
        console.log("\x1b[31m%s\x1b[0m", error)
        return res.status(500).json({ message: 'Error in the server' });
    }
}

async function sync_indicators() {
    const indicatorsRepo = await indicatorRepository.getAll();
    const indicatorsApp = await indicatorAppRepository.getAll();

    if (indicatorsRepo.length != indicatorsApp.length) {
        console.log("\x1b[36m%s\x1b[0m", "[indicatorController] Synchronizing indicators repository and app database.")

        for (const indApp of indicatorsApp) {
            const exists = indicatorsRepo.some(obj => obj.id === indApp.indID);
            if (!exists) {
                console.log("\x1b[36m%s\x1b[0m", `[indicatorController] The indicator with id = ${indApp.indID} doesn't exist in repository. Removing summary indicator in app db...`);
                const falseIndID = await indicatorAppRepository.remove(indApp.id);
            } else {
                console.log("\x1b[36m%s\x1b[0m", `[indicatorController] The indicator with id = ${indApp.indID} exists in repository. Updating summary indicator with id = ${indApp.id} in app db...`)
                const existingIndicator = await indicatorRepository.getById(indApp.indID);
                const falseIndID = await indicatorAppRepository.update(existingIndicator.name, existingIndicator.id, null, indApp.id);
            }
        }
        for (const indRepo of indicatorsRepo) {
            const exists = indicatorsApp.some(indApp => indApp.indID === indRepo.id);

            if (!exists) {
                console.log("\x1b[36m%s\x1b[0m", `[indicatorController] The indicator with id = ${indRepo.id} doesn't exist in app db. Creating summary indicator in app db...`);
                const insertID = await indicatorAppRepository.add(indRepo.name, indRepo.id, null);
            }
        }
    }
    return indicatorsRepo;
}

async function create_indicator(req, res) {

    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        console.log("\x1b[31m%s\x1b[0m", `[indicatorController] Indicator not added: there are errors in atributes ${errors.array()}`);
        return res.status(400).json({ errors: errors.array() });
    }


    const { name, dimension, formula, goal, measure, frequency, level } = req.body.indicator;
    const ind = new Indicator(name, dimension, formula, goal, measure, frequency, level);

    let indicatorID = undefined;
    let falseIndID = undefined;
    try {
        // Se comprueba que existe el indicador en el repositorio
        const existingIndicator = await indicatorRepository.getByName(name);

        if (existingIndicator != undefined) {
            console.log("\x1b[36m%s\x1b[0m", `[indicatorController] The indicator with id = ${indApp.indID} exists in repository. Invalid name's indicator...`)
            return res.status(406).json({ title: 'Create Indicator', message: "Error: invalid name's indicator", fields: ['name'] });
        }
        // Si existe se añade en el repositorio y la app db
        console.log("\x1b[36m%s\x1b[0m", `[indicatorController] The indicator doesn't exists in repository. Creating indicator...`)
        indicatorID = await indicatorRepository.add(ind);
        console.log("\x1b[36m%s\x1b[0m", `[indicatorController] The indicator doesn't exists in app db. Creating summary indicator...`)
        falseIndID = await indicatorAppRepository.add(ind.name, indicatorID, null);

        // Poco probable que se de este error
        if (falseIndID == undefined && indicatorID) {
            console.log("\x1b[31m%s\x1b[0m", `[indicatorController] Error in app db. Removing indicator from repository...`)
            const deleted = await indicatorRepository.remove(indicatorID);
            return res.status(500).json({ message: 'Error in the server' });
        }

        return res.status(201).json({ title: 'Create Indicator', message: 'Indicator created successfully', id: indicatorID });
    } catch (error) {
        // Poco probable que se de este error
        if (falseIndID == undefined && indicatorID) {
            console.log("\x1b[31m%s\x1b[0m", `[indicatorController] Error in the server... ${error}`)
            const deleted = await indicatorRepository.remove(indicatorID);
        }
        return res.status(500).json({ message: 'Error in the server' });
    }
}

async function get_indicator(req, res) {

    const { id } = req.params;

    try {

        const indicator = await indicatorRepository.getById(id);

        if (!indicator) {
            return res.status(404).json({ title: 'Get Indicator', message: 'Indicator not found' });
        } else {
            return res.status(200).json({ title: 'Get Indicator', message: 'Indicator fetched successfully', indicator: indicator });
        }
    } catch (error) {
        console.log("\x1b[31m%s\x1b[0m", `[indicatorController] Error in repository.`)
        return res.status(500).json({ message: 'Error in the server' });
    }
}

async function update_indicator(req, res) {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    const { indicator } = req.body;

    let idIndicatorUpdated = undefined;
    let falseIdIndicatorUpdated = undefined;
    try {

        const realIndicator = await indicatorRepository.getById(indicator.id);

        if (realIndicator == undefined) {
            return res.status(404).json({ title: 'Update Indicator', message: "Error: indicator not found", indicator: indicator.id });
        }

        const existingIndicatorApp = await indicatorAppRepository.getByIndID(realIndicator.id);

        if (existingIndicatorApp == undefined || existingIndicatorApp["indID"] != indicator.id) {
            return res.status(500).json({ message: 'Error in the server' });
        }

        console.log("\x1b[36m%s\x1b[0m", `[indicatorController] The indicator with id = ${indicator.id} exists in repository. Updating indicator...`)
        idIndicatorUpdated = await indicatorRepository.update(indicator);

        console.log("\x1b[36m%s\x1b[0m", `[indicatorController] The indicator with id = ${existingIndicatorApp["id"]} exists in app db. Updating summary indicator...`)
        falseIdIndicatorUpdated = await indicatorAppRepository.update(indicator.name, existingIndicatorApp["indID"], null, existingIndicatorApp["id"])

        if (falseIdIndicatorUpdated == undefined) {
            // Rollback de la operacion anterior
            console.log("\x1b[31m%s\x1b[0m", `[indicatorController] Error in app db. Dismissing changes...`)
            await indicatorRepository.update(realIndicator)
        }

        return res.status(202).json({ title: 'Update Indicator', message: 'Indicator updated successfully', id: idIndicatorUpdated });

    } catch (error) {
        if (falseIdIndicatorUpdated == undefined && idIndicatorUpdated) {
            console.log("\x1b[31m%s\x1b[0m", `[indicatorController] Error in app db. Dismissing changes...`)
            const deleted = await indicatorRepository.update(realIndicator);
        } else {
            console.log("\x1b[31m%s\x1b[0m", `[indicatorController] Error in the server...`)
        }
        return res.status(500).json({ message: 'Error in the server' });
    }
}


async function delete_indicator(req, res) {
    const { id } = req.params;

    try {
        // Se comprueba que existe el indicador en el repositorio
        const existsInd = await indicatorRepository.getById(id);
        if (existsInd == undefined) {
            return res.status(404).json({ title: 'Remove Indicator', message: 'Indicator not found' });
        }
        // Si existe se intenta borrar
        console.log("\x1b[36m%s\x1b[0m", `[indicatorController] The indicator with id = ${id} exists in repository. Removing indicator...`)
        const removed = await indicatorRepository.remove(id);

        try {
            // Se comprueba que existe el indicador en la base de datos de la app
            const existsIndApp = await indicatorAppRepository.getByIndID(id);
            if (existsIndApp == undefined) {
                return res.status(500).json({ message: 'Error in the server' });
            }
            // Si existe se intenta borrar
            console.log("\x1b[36m%s\x1b[0m", `[indicatorController] The indicator with id = ${existsIndApp.id} exists in app db. Removing summary indicator...`)
            const removedInApp = await indicatorAppRepository.remove(id);

            // Se completa la acción de borrado
            return res.status(200).json({ title: 'Remove Indicator', message: 'Indicator removed successfully', id: removed });

        } catch (error) {
            // Se produce un error en la base de datos de la aplicacion
            console.log("\x1b[31m%s\x1b[0m", `[indicatorController] Error in app db ${error}`)
            return res.status(500).json({ message: 'Error in the server' });
        }
    } catch (error) {
        // Se produce un error en la base de datos del repositorio
        console.log("\x1b[31m%s\x1b[0m", `[indicatorController] Error in repository ${error}`)
        return res.status(500).json({ message: 'Error in the server' });
    }
}

async function delete_all_indicators(req, res) {

    const { indicators } = req.body;

    if (indicators == undefined || indicators.length == 0) {
        return res.status(500).json({ title: 'Remove selected indicators', message: "Any indicator selected" });
    }

    try {
        var notRemoved = [...indicators];
        i = 0;
        for (const indicator of indicators) {
            // Se comprueba que existe el indicador en la base de datos de la app
            const existsInd = await indicatorRepository.getById(indicator.id);
            var response = null;

            // Si existe se intenta borrar
            if (existsInd != undefined) {
                console.log("\x1b[36m%s\x1b[0m", `[indicatorController] The indicator with id = ${existsInd.id} exists in repository. Removing indicator...`)
                response = await indicatorRepository.remove(indicator.id);
            }

            try {
                var responseApp = null;

                // Se comprueba que existe el indicador en la base de datos de la app
                const existsIndApp = await indicatorAppRepository.getByIndID(indicator.id);

                // Si existe se intenta borrar
                if (existsIndApp != undefined) {
                    console.log("\x1b[36m%s\x1b[0m", `[indicatorController] The indicator with id = ${existsIndApp.id} exists in app db. Removing summary indicator...`)
                    responseApp = await indicatorAppRepository.remove(indicator.id);
                }

            } catch (error) {
                // Se produce un error en la base de datos de la aplicacion
                console.log("\x1b[31m%s\x1b[0m", `[indicatorController] Error in app db ${error}`)
                return res.status(500).json({ message: 'Error in the server' });
            }

            // Se consigue borrar y se borra de la lista de indicadores a eliminar
            if (response != null && responseApp != null) {
                notRemoved.splice(i, 1);
            } else {
                i++;
            }
        }

        if (Object.keys(notRemoved).length == 0) {
            // Se han conseguido borrar todos los indicadores
            return res.status(200).json({ title: 'Remove selected indicators', message: 'Indicators removed successfully' });
        } else {
            // No se han podido borrar todos los indicadores
            return res.status(406).json({ title: 'Remove selected indicators', message: "It's not possible to remove some indicators", indicator: notRemoved });
        }
    } catch (error) {
        // Se produce un error en la base de datos del repositorio
        console.log("\x1b[31m%s\x1b[0m", `[indicatorController] Error in repository ${error}`)
        return res.status(500).json({ message: 'Error in the server' });
    }
}

module.exports = {
    get_all_indicators,
    create_indicator,
    get_indicator,
    update_indicator,
    delete_indicator,
    delete_all_indicators
};
