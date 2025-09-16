require('dotenv').config();
const mongoose = require('mongoose');
const Author = require('../models/author');
const Book = require('../models/book');

(async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, { dbName: 'hybrid_api' });
    await Author.deleteMany({});
    await Book.deleteMany({});
    const authors = await Author.insertMany([
      { name: 'Gabriel García Márquez', country: 'Colombia', birthYear: 1927 },
      { name: 'Julio Cortázar', country: 'Argentina', birthYear: 1914 }
    ]);
    const [gabriel, julio] = authors;
    await Book.insertMany([
      { title: 'Cien años de soledad', year: 1967, genre: 'Ficción', author: gabriel._id },
      { title: 'Rayuela', year: 1963, genre: 'Ficción', author: julio._id }
    ]);
    console.log('✅ Seed cargado');
  } catch (e) {
    console.error('Error en seed:', e);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
})();
