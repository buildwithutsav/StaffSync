const express = require("express");
const router = express.Router();

const {
  markAttendance,
  getMyAttendance,
  getAllAttendance,
  getAttendanceReport
} = require("../controllers/attendanceController");

const authMiddleware = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

router.post("/", authMiddleware, markAttendance);
router.get("/my-attendance", authMiddleware, getMyAttendance);
router.get("/report", authMiddleware, authorizeRoles("HR"), getAttendanceReport);
router.get("/", authMiddleware, authorizeRoles("HR"), getAllAttendance);

module.exports = router;
