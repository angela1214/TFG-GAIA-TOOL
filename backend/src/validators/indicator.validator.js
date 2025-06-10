const { body } = require('express-validator');

const indicatorsValidator = [
  
  body('name')
    .notEmpty().withMessage('Name is required.'),

  body('dimension')
    .notEmpty().withMessage('Dimension is required.'),

  body('formula')
    .notEmpty().withMessage('Formula is required.')
    .isLength({ min: 1, max: 300 }).withMessage('Formula must be at most 300 characters long.'),

  body('goal')
    .notEmpty().withMessage('Goal is required.')
    .custom(value => {
      const allowed = ['maximize', 'minimize'];
      if (!allowed.includes(value.toLowerCase())) {
        throw new Error('Frequency must be either "maximize" or "minimize".');
      }
      return true;
    }),

  body('measure')
    .notEmpty().withMessage('Measure is required.'),

  body('frequency')
    .notEmpty().withMessage('Frequency is required.'),

  body('level')
    .optional()
    .isLength({ min: 0, max: 100 }).withMessage('Level must be between 1 and 100 characters if provided.'),
];

module.exports = indicatorsValidator;
