const { body } = require('express-validator');

const organizationsValidator = [
  
  body('name')
    .notEmpty().withMessage('Name is required.')
    .isLength({ min: 3, max: 50 }).withMessage('Name must be at least 3 characters.'),

  body('country')
    .notEmpty().withMessage('Country is required.'),

  body('sector')
    .notEmpty().withMessage('Sector is required.'),

  body('website')
    .notEmpty().withMessage('Website is required.')
    .isURL().withMessage('Please provide a valid URL.')
    .isLength({ max: 200 }).withMessage('Website must be at most 200 characters long.'),

  body('goals')
    .isArray({ min: 1 }).withMessage('Goals are required.'),

  body('factors')
    .isArray({ min: 1 }).withMessage('Factors are required.'),
];

module.exports = organizationsValidator;
