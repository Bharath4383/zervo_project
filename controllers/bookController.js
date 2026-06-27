const Book = require("../models/Book");
const Author = require("../models/Author");

// Create Book
const createBook = async (req, res) => {
  try {
    const { title, price, authorId } = req.body;

    if (!title || !price || !authorId) {
      return res.status(400).json({
        success: false,
        message: "Title, Price and Author ID are required",
      });
    }

    // Check Author Exists
    const author = await Author.findByPk(authorId);

    if (!author) {
      return res.status(404).json({
        success: false,
        message: "Author not found",
      });
    }

    const book = await Book.create({
      title,
      price,
      authorId,
    });

    res.status(201).json({
      success: true,
      message: "Book created successfully",
      data: book,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get All Books
const getBooks = async (req, res) => {
  try {

    const books = await Book.findAll({
      include: Author,
    });

    res.status(200).json({
      success: true,
      data: books,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// Get Book By Id
const getBookById = async (req, res) => {

  try {

    const book = await Book.findByPk(req.params.id, {
      include: Author,
    });

    if (!book) {
      return res.status(404).json({
        success: false,
        message: "Book not found",
      });
    }

    res.status(200).json({
      success: true,
      data: book,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// Update Book
const updateBook = async (req, res) => {

  try {

    const book = await Book.findByPk(req.params.id);

    if (!book) {
      return res.status(404).json({
        success: false,
        message: "Book not found",
      });
    }

    await book.update(req.body);

    res.status(200).json({
      success: true,
      message: "Book updated successfully",
      data: book,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// Delete Book
const deleteBook = async (req, res) => {

  try {

    const book = await Book.findByPk(req.params.id);

    if (!book) {
      return res.status(404).json({
        success: false,
        message: "Book not found",
      });
    }

    await book.destroy();

    res.status(200).json({
      success: true,
      message: "Book deleted successfully",
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

module.exports = {
  createBook,
  getBooks,
  getBookById,
  updateBook,
  deleteBook,
};