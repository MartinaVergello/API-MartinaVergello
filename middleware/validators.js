const { body, validationResult } = require('express-validator');

const validate = (validations) => {
  return async (req, res, next) => {
    await Promise.all(validations.map(v => v.run(req)));
    const errors = validationResult(req);
    if (errors.isEmpty()) return next();
    return res.status(400).json({ errors: errors.array() });
  };
};

module.exports = {
  validate,
  userRegisterValidation: [
    body('name').notEmpty().withMessage('Nombre es requerido'),
    body('email').isEmail().withMessage('Email inválido'),
    body('password').isLength({ min: 6 }).withMessage('Password mínimo 6 caracteres')
  ],
  userLoginValidation: [
    body('email').isEmail(),
    body('password').exists()
  ],
  authorValidation: [
    body('name').notEmpty().withMessage('Nombre de autor requerido'),
    body('birthYear').optional().isInt().withMessage('Año de nacimiento debe ser número')
  ],
  bookValidation: [
    body('title').notEmpty().withMessage('Título requerido'),
    body('author').notEmpty().withMessage('Author ID requerido'),
    body('year').optional().isInt().withMessage('Año debe ser número')
  ]
};
