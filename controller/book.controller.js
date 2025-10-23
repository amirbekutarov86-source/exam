const Book = require("../models/Book");
const Author = require("../models/Author");

// ✅ Yangi kitob qo‘shish (Alisher Navoiyga bog‘lab)
exports.createBook = async (req, res) => {
  try {
    const { authorId } = req.body;

    const author = await Author.findById(authorId);
    if (!author) return res.status(404).json({ message: "Author not found" });

    const book = new Book(req.body);
    await book.save();
    res.status(201).json(book);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// ✅ Barcha kitoblarni olish
exports.getBooks = async (req, res) => {
  try {
    const books = await Book.find().populate("author", "full_name period");
    res.json(books);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Bitta kitobni olish (ID bo‘yicha)
exports.getBookById = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id).populate("author", "full_name");
    if (!book) return res.status(404).json({ message: "Book not found" });
    res.json(book);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Kitobni yangilash
exports.updateBook = async (req, res) => {
  try {
    const book = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!book) return res.status(404).json({ message: "Book not found" });
    res.json(book);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// ✅ Kitobni o‘chirish
exports.deleteBook = async (req, res) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);
    if (!book) return res.status(404).json({ message: "Book not found" });
    res.json({ message: "Book deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
