const express = require("express");
const router = express.Router();
const memberController = require("../controllers/memberController");

// ➕ Add new member
router.post("/add", memberController.addMember);

// 👥 Get all members
router.get("/", memberController.getMembers);

// ✏️ Update member by ID
router.put("/:id", memberController.updateMember);

// ❌ Delete member by ID
router.delete("/:id", memberController.deleteMember);

module.exports = router;
