// backend/routes/bookRoutes.js
const express = require("express");
const router = express.Router();
const bookController = require("../controllers/bookController");

// ✅ Routes for Book CRUD
router.post("/add", bookController.addBook);      // Add a new book
router.get("/", bookController.getBooks);         // Get all books
router.put("/:id", bookController.updateBook);    // Update a book by ID
router.delete("/:id", bookController.deleteBook); // Delete a book by ID

module.exports = router;   // <-- important!
