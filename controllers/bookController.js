const Book = require('../models/book');

exports.getAllBooks = async (req, res) => {
  try {
    const { genre, year, authorName, title, limit = 10, page = 1, sort } = req.query;
    const filter = {};

    if (genre) filter.genre = genre;
    if (year) filter.year = Number(year);
    if (title) filter.title = new RegExp(title, 'i'); // búsqueda por nombre (título)
    // authorName -> búsqueda en autor poblado
    let query = Book.find(filter).populate('author');

    // filtro por authorName (búsqueda por nombre de autor)
    if (authorName) {
      query = query.where('author').in(
        (await Book.model('Author').find({ name: new RegExp(authorName, 'i') })).map(a => a._id)
      );
      query = Book.find(filter).populate('author').where('author').in(
        (await Book.model('Author').find({ name: new RegExp(authorName, 'i') })).map(a => a._id)
      );
    }

    // sorting
    if (sort) query = query.sort(sort);

    // pagination
    const skip = (Number(page) - 1) * Number(limit);
    const books = await query.skip(skip).limit(Number(limit));
    res.json(books);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};

exports.getBookById = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id).populate('author');
    if (!book) return res.status(404).json({ msg: 'Libro no encontrado' });
    res.json(book);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};

exports.createBook = async (req, res) => {
  try {
    const { title, summary, genre, year, author } = req.body;
    const book = new Book({ title, summary, genre, year, author });
    await book.save();
    res.status(201).json(book);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};

exports.updateBook = async (req, res) => {
  try {
    const updates = req.body;
    const book = await Book.findByIdAndUpdate(req.params.id, updates, { new: true });
    if (!book) return res.status(404).json({ msg: 'Libro no encontrado' });
    res.json(book);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};

exports.deleteBook = async (req, res) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);
    if (!book) return res.status(404).json({ msg: 'Libro no encontrado' });
    res.json({ msg: 'Libro eliminado' });
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};
