const Member = require("../models/Member");

// ➕ Add new member
exports.addMember = async (req, res) => {
  try {
    const member = new Member(req.body);
    await member.save();
    res.json({ message: "Member added successfully!", member });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// 👥 Get all members
exports.getMembers = async (req, res) => {
  const members = await Member.find();
  res.json(members);
};

// ✏️ Update member
exports.updateMember = async (req, res) => {
  const member = await Member.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(member);
};

// ❌ Delete member
exports.deleteMember = async (req, res) => {
  await Member.findByIdAndDelete(req.params.id);
  res.json({ message: "Member deleted successfully!" });
};
