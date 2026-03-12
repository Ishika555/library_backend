const express = require("express");
const router = express.Router();
const bookController = require("../controllers/bookController");

// Add new book
router.post("/books", bookController.createBook);

// Get all books
router.get("/books", bookController.getBooks);

// Search book by title
router.get("/books/search", bookController.searchBook);

// Get book by ID
router.get("/books/:id", bookController.getBookById);

// Update book
router.put("/books/:id", bookController.updateBook);

// Delete book
router.delete("/books/:id", bookController.deleteBook);

module.exports = router;