const express = require("express");
const router = express.Router();

const {
  applyLeave,
  getMyLeaves,
  getAllLeaves,
  updateLeaveStatus
} = require("../controllers/leaveController");

const authMiddleware = require("../middleware/authMiddleware");

router.post("/", authMiddleware, applyLeave);
router.get("/my-leaves", authMiddleware, getMyLeaves);
router.get("/", authMiddleware, getAllLeaves);
router.put("/:id/status", authMiddleware, updateLeaveStatus);

module.exports = router;
