const mongoose = require("mongoose");

const borrowSchema = new mongoose.Schema({
  memberId: { type: mongoose.Schema.Types.ObjectId, ref: "Member", required: true },
  bookId: { type: mongoose.Schema.Types.ObjectId, ref: "Book", required: true },
  borrowDate: { type: Date, default: Date.now },
  dueDate: { type: Date },
  returnedOn: { type: Date }
});

module.exports = mongoose.model("Borrow", borrowSchema);
