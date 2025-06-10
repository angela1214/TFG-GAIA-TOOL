const { body } = require('express-validator');

const processesValidator = [

    body('name')
    .notEmpty().withMessage('Name is required.')
    .isLength({ min: 3, max: 50 }).withMessage('Name must be at least 3 characters.'),

    body('type')
    .notEmpty().withMessage('Type is required.'),

    body('description')
    .optional(),

    body('map')
    .optional(),

    body('responsible')
    .notEmpty().withMessage('Responsible is required.')
    .isLength({ min: 3, max: 50 }).withMessage('Responsible name must be at least 3 characters.'),

];

module.exports = processesValidator;