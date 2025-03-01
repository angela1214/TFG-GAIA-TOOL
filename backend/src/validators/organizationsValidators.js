const { body } = require('express-validator');

const organizationsValidator = [
  
  body('organization.name')
    .notEmpty().withMessage('Name is required.')
    .isLength({ min: 3, max: 50 }).withMessage('Name must be between 3 and 50 characters.'),

  body('organization.country')
    .notEmpty().withMessage('Country is required.')
    .isLength({ min: 1, max: 20 }).withMessage('Country must be between 1 and 20 characters.'),

  body('organization.sector')
    .notEmpty().withMessage('Sector is required.')
    .isLength({ min: 1, max: 50 }).withMessage('Sector must be between 1 and 50 characters.'),

  body('organization.website')
    .notEmpty().withMessage('Website is required.')
    .isURL().withMessage('Please provide a valid URL.')
    .isLength({ max: 200 }).withMessage('Website must be at most 200 characters long.'),

  body('organization.goals')
    .notEmpty().withMessage('Goals are required.')
    .custom((value) => value.length > 0).withMessage('Goals must be between 1 and 1000 characters.'),

  body('organization.factors')
    .notEmpty().withMessage('Factors are required.')
    .custom((value) => value.length > 0).withMessage('Factors must be between 1 and 1000 characters.'),
];

module.exports = organizationsValidator;
