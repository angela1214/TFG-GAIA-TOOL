const { body } = require('express-validator');

const indicatorsValidator = [

  body('indicator.name')
    .isString().withMessage('The name must be a string.')
    .notEmpty().withMessage('The name is required.')
    .isLength({ max: 200 }).withMessage('The name must be at most 200 characters long.'),

  body('indicator.dimension')
    .isString().withMessage('The dimension must be a string.')
    .notEmpty().withMessage('The dimension is required.')
    .isLength({ max: 100 }).withMessage('The dimension must be at most 100 characters long.'),

  body('indicator.formula')
    .isString().withMessage('The formula must be a string.')
    .notEmpty().withMessage('The formula is required.')
    .isLength({ max: 300 }).withMessage('The formula must be at most 300 characters long.'),

  body('indicator.goal')
    .isString().withMessage('The goal must be a string.')
    .notEmpty().withMessage('The goal is required.')
    .isLength({ max: 50 }).withMessage('The goal must be at most 50 characters long.'),

  body('indicator.measure')
    .isString().withMessage('The measure must be a string.')
    .notEmpty().withMessage('The measure is required.')
    .isLength({ max: 80 }).withMessage('The measure must be at most 80 characters long.'),

  body('indicator.frequency')
    .isString().withMessage('The frequency must be a string.')
    .notEmpty().withMessage('The frequency is required.')
    .isLength({ max: 50 }).withMessage('The frequency must be at most 50 characters long.')
];

module.exports = indicatorsValidator;
