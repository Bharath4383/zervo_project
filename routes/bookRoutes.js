const express = require("express");
const router = express.Router();

const {
  createBook,
  getBooks,
  getBookById,
  updateBook,
  deleteBook,
} = require("../controllers/bookController");

const authMiddleware = require("../middleware/authMiddleware");
const rateLimiter = require("../middleware/rateLimiter");

router.get("/", getBooks);
router.get("/:id", getBookById);

router.post("/", authMiddleware, rateLimiter, createBook);

router.put("/:id", authMiddleware, rateLimiter, updateBook);

router.delete("/:id", authMiddleware, rateLimiter, deleteBook);

module.exports = router;