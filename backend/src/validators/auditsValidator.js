const { body } = require('express-validator');

const auditValidator = [
  // Validación del nombre de la auditoría
  body('audit.name')
    .notEmpty().withMessage('Name is required.')
    .isLength({ min: 3, max: 100 }).withMessage('Name must be between 3 and 100 characters.'),

  // Validación de la descripción de la auditoría (opcional)
  body('audit.description')
    .optional()
    .isLength({ max: 200 }).withMessage('Description must be at most 200 characters long.'),

  // Validación del auditor
  body('audit.auditor')
    .notEmpty().withMessage('Auditor is required.')
    .isLength({ min: 3, max: 50 }).withMessage('Auditor must be between 3 and 50 characters long.'),

  // Validación del gerente
  body('audit.manager')
    .notEmpty().withMessage('Manager is required.')
    .isLength({ min: 3, max: 50 }).withMessage('Manager must be between 3 and 50 characters long.'),

  // Validación de la fecha de inicio (init_date)
  body('audit.init_date')
    .notEmpty().withMessage('Start date is required.')
    .isISO8601().withMessage('Start date must be a valid date in ISO 8601 format.')
    .toDate(),

  // Validación de la fecha de fin (end_date)
  body('audit.end_date')
    .notEmpty().withMessage('End date is required.')
    .isISO8601().withMessage('End date must be a valid date in ISO 8601 format.')
    .toDate()
    .custom((value, { req }) => {
      if (new Date(value) < new Date(req.body.audit.init_date)) {
        throw new Error('End date must be after the start date.');
      }
      return true;
    }),

  // Validación de la frecuencia
  body('audit.frequency')
    .notEmpty().withMessage('Frequency is required.')
    .isLength({ max: 50 }).withMessage('Frequency must be at most 50 characters long.'),

  // Validación del estado
  body('audit.state')
    .notEmpty().withMessage('State is required.')
    .isLength({ max: 50 }).withMessage('State must be at most 50 characters long.'),

  // Validación de la organización
  body('audit.organization')
    .notEmpty().withMessage('Organization is required.')
    .isInt().withMessage('Organization must be a valid integer.')
    .custom((value) => {
      return isValidOrganizationId(value);
    }).withMessage('Organization must be a valid organization ID.')
];

module.exports = auditValidator;

