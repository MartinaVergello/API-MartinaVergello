const express = require('express');
const router = express.Router();
const { validate, userRegisterValidation, userLoginValidation } = require('../middleware/validators');
const authController = require('../controllers/authController');

router.post('/register', validate(userRegisterValidation), authController.register);
router.post('/login', validate(userLoginValidation), authController.login);

module.exports = router;
