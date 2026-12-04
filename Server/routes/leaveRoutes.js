const express = require("express");
const router = express.Router();

const {
  applyLeave,
  getMyLeaves,
  getAllLeaves,
  updateLeaveStatus
} = require("../controllers/leaveController");

const authMiddleware = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

router.post("/", authMiddleware, applyLeave);
router.get("/my-leaves", authMiddleware, getMyLeaves);
router.get("/", authMiddleware, authorizeRoles("HR"), getAllLeaves);
router.put("/:id/status", authMiddleware, authorizeRoles("HR"), updateLeaveStatus);

module.exports = router;
