const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { validate, bookValidation } = require('../middleware/validators');
const bookController = require('../controllers/bookController');

// Public
router.get('/', bookController.getAllBooks);
router.get('/:id', bookController.getBookById);

// Protected
router.post('/', auth, validate(bookValidation), bookController.createBook);
router.put('/:id', auth, bookController.updateBook);
router.delete('/:id', auth, bookController.deleteBook);

module.exports = router;
