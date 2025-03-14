const { body } = require('express-validator');

const processValidator = [

  // Validación del nombre
  body('process.name')
    .notEmpty().withMessage('Name is required.')
    .isLength({ min: 3, max: 70 }).withMessage('Name must be between 3 and 70 characters.'),

  // Validación del tipo
  body('process.type')
    .notEmpty().withMessage('Type is required.')
    .isIn(['Strategic', 'Key', 'Support']).withMessage('Type must be one of the following: Strategic, Key, Support.'),

  // Validación del responsable
  body('process.responsible')
    .notEmpty().withMessage('Responsible is required.')
    .isLength({ min: 3, max: 50 }).withMessage('Responsible must be between 3 and 50 characters.'),

  // Validación del mapa (si existe, comprobar que es una imagen válida)
  // body('process.map')
  //   .optional()
  //   .isMimeType(['image/jpeg', 'image/png', 'image/gif']).withMessage('Map must be a valid image (jpeg, png, gif).'),

  // // Validación de los indicadores (indicators)
  // body('process.indicators')
  //   .isArray().withMessage('Indicators must be an array.')
  //   .notEmpty().withMessage('At least one indicator is required.')
  //   .custom((value) => {
  //     return value.every((indicator, index) => {
  //       // Validación de cada indicador
  //       if (!indicator.factor || typeof indicator.factor !== 'object') {
  //         throw new Error(`Factor cannot be null or invalid for indicator at index ${index}.`);
  //       }

  //       // Validación de factor
  //       const factor = indicator.factor;
  //       if (!factor.id || isNaN(factor.id)) {
  //         throw new Error(`Factor id must be a valid number for indicator at index ${index}.`);
  //       }
  //       if (!factor.name || typeof factor.name !== 'string' || factor.name.trim().length === 0) {
  //         throw new Error(`Factor name must be a non-empty string for indicator at index ${index}.`);
  //       }
  //       if (!factor.organization || !isValidOrganization(factor.organization)) {
  //         throw new Error(`Factor organization must be a valid ID for indicator at index ${index}.`);
  //       }

  //       return true;
  //     });
  //   }).withMessage('Indicators must have valid factor values.')
    
];

module.exports = processValidator;
