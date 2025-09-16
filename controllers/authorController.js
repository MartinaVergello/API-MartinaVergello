const Author = require('../models/author');

exports.getAllAuthors = async (req, res) => {
  try {
    const { name, birthYear } = req.query;
    const filter = {};
    if (name) filter.name = new RegExp(name, 'i');
    if (birthYear) filter.birthYear = birthYear;
    const authors = await Author.find(filter);
    res.json(authors);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};

exports.getAuthorById = async (req, res) => {
  try {
    const author = await Author.findById(req.params.id);
    if (!author) return res.status(404).json({ msg: 'Autor no encontrado' });
    res.json(author);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};

exports.createAuthor = async (req, res) => {
  try {
    const { name, bio, birthYear } = req.body;
    const author = new Author({ name, bio, birthYear });
    await author.save();
    res.status(201).json(author);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};

exports.updateAuthor = async (req, res) => {
  try {
    const updates = req.body;
    const author = await Author.findByIdAndUpdate(req.params.id, updates, { new: true });
    if (!author) return res.status(404).json({ msg: 'Autor no encontrado' });
    res.json(author);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};

exports.deleteAuthor = async (req, res) => {
  try {
    const author = await Author.findByIdAndDelete(req.params.id);
    if (!author) return res.status(404).json({ msg: 'Autor no encontrado' });
    res.json({ msg: 'Autor eliminado' });
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};
