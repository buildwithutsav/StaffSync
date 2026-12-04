const Leave = require("../models/Leave");

// Apply for leave
const applyLeave = async (req, res) => {
  try {
    const { startDate, endDate, reason } = req.body;

    const leave = new Leave({
      user: req.user._id,
      startDate,
      endDate,
      reason
    });

    await leave.save();

    res.status(201).json({
      success: true,
      message: "Leave application submitted",
      leave
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get logged-in user's leaves
const getMyLeaves = async (req, res) => {
  try {
    const leaves = await Leave.find({ user: req.user._id })
      .populate("approvedBy", "name email");

    res.status(200).json({
      success: true,
      leaves
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get all leave applications
const getAllLeaves = async (req, res) => {
  try {
    const leaves = await Leave.find()
      .populate("user", "name email")
      .populate("approvedBy", "name email");

    res.status(200).json({
      success: true,
      leaves
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Update leave status
const updateLeaveStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!["Pending", "Approved", "Rejected"].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid leave status"
      });
    }

    const leave = await Leave.findByIdAndUpdate(
      req.params.id,
      {
        status,
        approvedBy: req.user._id
      },
      { new: true, runValidators: true }
    );

    if (!leave) {
      return res.status(404).json({
        success: false,
        message: "Leave application not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Leave status updated",
      leave
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  applyLeave,
  getMyLeaves,
  getAllLeaves,
  updateLeaveStatus
};
