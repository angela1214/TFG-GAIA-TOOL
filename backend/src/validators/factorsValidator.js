const { body } = require('express-validator');

const criticalFactorValidator = [
  
  body('criticalfactor.name')
    .isString().withMessage('The name must be a string.')
    .notEmpty().withMessage('The name is required.')
    .isLength({ max: 100 }).withMessage('The name must be at most 100 characters long.'),

  body('criticalfactor.organization')
    .isInt({ min: 1 }).withMessage('The organization must be a valid integer and greater than 0.')
    .notEmpty().withMessage('The organization is required.')
];

module.exports = criticalFactorValidator;
