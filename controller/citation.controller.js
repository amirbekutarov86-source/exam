const Citationschema = require("../schema/citation.schema");

// 📌 Barcha kitoblarni olish
const getALLCitations = async (req, res) => {
  try {
    const books = await Citationschema.find().populate("author_info");
    res.status(200).json(books);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// 📌 Yangi kitob qo‘shish
const addBook = async (req, res) => {
  try {
    const { book_id, desc, title, period, img, doc, page, published_year, genre, published } = req.body;

    await Citationschema.create({
      book_id,
      desc,
      title,
      period,
      img,
      doc,
      page,
      published_year,
      genre,
      published
    });

    res.status(201).json({
      message: "Added new book"
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

module.exports = {
  getALLCitations,
  addBook
};
