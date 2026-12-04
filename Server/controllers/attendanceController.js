const Attendance = require("../models/Attendance");

// Mark attendance
const markAttendance = async (req, res) => {
  try {
    const { checkInTime, checkOutTime, status } = req.body;

    const attendance = new Attendance({
      user: req.user._id,
      date: new Date(),
      checkInTime,
      checkOutTime,
      status: status || "Present"
    });

    await attendance.save();

    res.status(201).json({
      success: true,
      message: "Attendance marked successfully",
      attendance
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get logged-in user's attendance
const getMyAttendance = async (req, res) => {
  try {
    const attendance = await Attendance.find({
      user: req.user._id
    }).sort({ date: -1 });

    res.status(200).json({
      success: true,
      attendance
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get all attendance records
const getAllAttendance = async (req, res) => {
  try {
    const attendance = await Attendance.find()
      .populate("user", "name email")
      .sort({ date: -1 });

    res.status(200).json({
      success: true,
      attendance
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get attendance report
const getAttendanceReport = async (req, res) => {
  try {
    const report = await Attendance.aggregate([
      {
        $group: {
          _id: "$status",
          count: { $sum: 1 }
        }
      }
    ]);

    const summary = {
      total: 0,
      present: 0,
      absent: 0,
      halfDay: 0
    };

    report.forEach((item) => {
      summary.total += item.count;

      if (item._id === "Present") summary.present = item.count;
      if (item._id === "Absent") summary.absent = item.count;
      if (item._id === "Half Day") summary.halfDay = item.count;
    });

    res.status(200).json({
      success: true,
      summary
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  markAttendance,
  getMyAttendance,
  getAllAttendance,
  getAttendanceReport
};
