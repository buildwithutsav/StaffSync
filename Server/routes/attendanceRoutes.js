const express = require("express");
const router = express.Router();

const {
  markAttendance,
  getMyAttendance,
  getAllAttendance
} = require("../controllers/attendanceController");

const authMiddleware = require("../middleware/authMiddleware");

router.post("/", authMiddleware, markAttendance);
router.get("/my-attendance", authMiddleware, getMyAttendance);
router.get("/", authMiddleware, getAllAttendance);

module.exports = router;
