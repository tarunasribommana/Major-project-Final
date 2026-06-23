const Book = require("../models/Book");

// ➕ Add a new book
exports.addBook = async (req, res) => {
  try {
    const book = new Book(req.body);
    await book.save();
    res.json({ message: "Book added successfully!", book });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// 📚 Get all books
exports.getBooks = async (req, res) => {
  const books = await Book.find();
  res.json(books);
};

// ✏️ Update book
exports.updateBook = async (req, res) => {
  const book = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(book);
};

// ❌ Delete book
exports.deleteBook = async (req, res) => {
  await Book.findByIdAndDelete(req.params.id);
  res.json({ message: "Book deleted successfully!" });
};
