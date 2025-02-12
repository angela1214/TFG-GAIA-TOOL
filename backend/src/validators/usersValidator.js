const { body } = require('express-validator');

const usersValidator = [

  body('user.username')
    .notEmpty().withMessage('Username is required.')
    .isLength({ min: 3, max: 50 }).withMessage('Username must be between 3 and 50 characters.'),

  body('user.password')
    .notEmpty().withMessage('Password is required.')
    .isLength({ min: 5, max: 200 }).withMessage('Password must be between 5 and 200 characters.')
    .matches(/\d/).withMessage('Password must contain at least one digit.'),

  body('user.name')
    .notEmpty().withMessage('Name is required.')
    .isLength({ min: 3, max: 50 }).withMessage('Name must be between 3 and 50 characters.'),

  body('user.email')
    .notEmpty().withMessage('Email is required.')
    .isEmail().withMessage('Please provide a valid email address.')
    .isLength({ max: 50 }).withMessage('Email must be at most 50 characters long.'),

];

module.exports = usersValidator;
