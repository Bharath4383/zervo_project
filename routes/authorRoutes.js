const express = require("express");
const router = express.Router();

const {
  createAuthor,
  getAuthors,
  getAuthorById,
  updateAuthor,
  deleteAuthor,
} = require("../controllers/authorController");

const authMiddleware = require("../middleware/authMiddleware");
const rateLimiter = require("../middleware/rateLimiter");

router.get("/", getAuthors);
router.get("/:id", getAuthorById);

router.post("/", authMiddleware, rateLimiter, createAuthor);

router.put("/:id", authMiddleware, rateLimiter, updateAuthor);

router.delete("/:id", authMiddleware, rateLimiter, deleteAuthor);

module.exports = router;