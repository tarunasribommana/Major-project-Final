const express = require("express");
const router = express.Router();
const borrowController = require("../controllers/borrowController");

// ➕ Add borrow record
router.post("/add", borrowController.addBorrow);

// 👀 Get all borrow records
router.get("/", borrowController.getBorrows);

// ✅ Return book
router.put("/return/:id", borrowController.returnBook);

// 🗑️ Delete borrow record
router.delete("/:id", borrowController.deleteBorrow);

module.exports = router;
