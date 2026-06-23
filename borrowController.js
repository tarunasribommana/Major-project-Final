const Borrow = require("../models/Borrow");

// ➕ Add borrow record
exports.addBorrow = async (req, res) => {
  try {
    const { memberId, bookId, dueDate } = req.body;
    const borrow = new Borrow({ memberId, bookId, dueDate });
    await borrow.save();
    res.json({ message: "Borrow record added successfully!", record: borrow });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// 👀 Get all borrow records with member & book details
exports.getBorrows = async (req, res) => {
  try {
    const records = await Borrow.find()
      .populate("memberId", "name email phone")   // show member info
      .populate("bookId", "title author isbn");   // show book info
    res.json(records);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ✅ Return book (mark as returned)
exports.returnBook = async (req, res) => {
  try {
    const record = await Borrow.findByIdAndUpdate(
      req.params.id,
      { returnedOn: new Date() },
      { new: true }
    );
    if (!record) {
      return res.status(404).json({ message: "Borrow record not found" });
    }
    res.json({ message: "Book returned successfully!", record });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// 🗑️ Delete borrow record
exports.deleteBorrow = async (req, res) => {
  try {
    const deletedRecord = await Borrow.findByIdAndDelete(req.params.id);
    if (!deletedRecord) {
      return res.status(404).json({ message: "Borrow record not found" });
    }
    res.json({ message: "Borrow record deleted successfully!" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
