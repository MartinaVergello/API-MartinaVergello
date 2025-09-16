const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { validate, authorValidation } = require('../middleware/validators');
const authorController = require('../controllers/authorController');

// Public: listar autores (con filtros)
router.get('/', authorController.getAllAuthors);
router.get('/:id', authorController.getAuthorById);

// Protected: crear/editar/eliminar autores
router.post('/', auth, validate(authorValidation), authorController.createAuthor);
router.put('/:id', auth, authorController.updateAuthor);
router.delete('/:id', auth, authorController.deleteAuthor);

module.exports = router;
