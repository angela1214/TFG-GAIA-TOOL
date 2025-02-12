const indicatorRepository = require('../repositories/indicatorRepository');
const { validationResult } = require('express-validator');
const Indicator = require('../models/indicator');

async function get_all_indicators(req, res){
    try {
        const indicators = await indicatorRepository.getAll();
        return res.status(200).json({
            title: 'All Indicators',
            indicators: indicators
        });
    } catch(error) {
        console.log(error)
        return res.status(500).json({message: 'Error in the server'});
    }
}

async function create_indicator(req, res){

    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    
    const { name, dimension, formula, goal, measure, frequency, level } = req.body.indicator;
    const ind = new Indicator(name, dimension, formula, goal, measure, frequency, level);
    
    try {
        const indicatorID = await indicatorRepository.add(ind);
        return res.status(201).json({
            title: 'Create Indicator',
            message: 'Indicator created successfully',
            id: indicatorID,
        });
    } catch(error) {
        console.log(error)
        return res.status(500).json({message: 'Error in the server'});
    }
}

async function get_indicator(req, res) {
    
    const { id } = req.params;

    try {

        const indicator = await indicatorRepository.getById(id);

        if (!indicator) {
            return res.status(404).json({
                title: 'Get Indicator',
                message: 'Indicator not found'
            });
        }

        return res.status(200).json({
            title: 'Get Indicator',
            message: 'Indicator fetched successfully',
            indicator: indicator
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Error in the server' });
    }
}

async function update_indicator(req, res) {
    const errors = validationResult(req);
    
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    const { indicator } = req.body;    

    try {
        console.log(indicator)
        const existingIndicator = await indicatorRepository.getByName(indicator.name);
        if (existingIndicator != undefined && existingIndicator.id != indicator.id) {
            return res.status(406).json({ 
                title: 'Create Indicator',
                message: "Error: invalid name's indicator",
                fields: ['name'],
            });
        }
    
        const idIndicatorUpdated = await indicatorRepository.update(indicator);

        return res.status(202).json({
            title: 'Update Indicator',
            message: 'Indicator updated successfully',
            id: idIndicatorUpdated,
        });

    } catch (error){
        console.error(error);
        return res.status(500).json({ message: 'Error in the server' });
    }
}


async function delete_indicator(req, res) {
    const { id } = req.params;
    try {
        const existsInd = await indicatorRepository.getById(id);
        if (existsInd == undefined){
            return res.status(404).json({ 
                title: 'Remove Indicator',
                message: 'Indicator not found',
            });
        }

        const removed = await indicatorRepository.remove(id);

        return res.status(200).json({
            title: 'Remove Indicator',
            message: 'Indicator removed successfully',
            id: removed,
        });
    } catch (error) {
        console.log(error)
    }
}

async function delete_all_indicators(req, res){

    const { indicators } = req.body;

    if (indicators == undefined || indicators.length == 0){
        return res.status(500).json({
            title: 'Remove selected indicators',
            message: "Any indicator selected",
        });
    }
    try {
        var notRemoved = [...indicators];
        i=0;
        for (const indicator of indicators){
            const existsInd = await indicatorRepository.getById(indicator.id);
            var response = null;
            if (existsInd != undefined){
                response = await indicatorRepository.remove(indicator.id);
            }
            if (response != null) {
                notRemoved.splice(i, 1);
            } else {
                i++;
            }
        }
        if (Object.keys(notRemoved).length == 0){
            return res.status(200).json({
                title: 'Remove selected indicators',
                message: 'Indicators removed successfully',
            });
        } else {
            return res.status(406).json({
                title: 'Remove selected indicators',
                message: "It's not possible to remove some indicators",
                indicator: notRemoved,
            });
        }
    } catch (error) {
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
