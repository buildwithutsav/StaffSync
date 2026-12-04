const crypto = require("crypto");
const Employee = require("../models/Employee");
const User = require("../models/User");

// Get all employees
const getEmployees = async (req, res) => {
  try {
    const employees = await Employee.find()
      .populate("user", "name email role");

    res.status(200).json({
      success: true,
      employees
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Add employee and create a separate login account
const addEmployee = async (req, res) => {
  let createdUser = null;

  try {
    const {
      employeeId,
      firstName,
      lastName,
      name,
      email,
      department,
      designation,
      joiningDate,
      salary
    } = req.body;

    const normalizedEmail = email?.trim().toLowerCase();
    const employeeName =
      name?.trim() ||
      `${firstName || ""} ${lastName || ""}`.trim();

    if (!employeeId || !employeeName || !normalizedEmail || !department) {
      return res.status(400).json({
        success: false,
        message: "Employee ID, name, email and department are required"
      });
    }

    const existingUser = await User.findOne({
      email: normalizedEmail
    });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "An account with this email already exists"
      });
    }

    const existingEmployee = await Employee.findOne({
      employeeId: employeeId.trim()
    });

    if (existingEmployee) {
      return res.status(400).json({
        success: false,
        message: "Employee ID already exists"
      });
    }

    const temporaryPassword = crypto.randomBytes(12).toString("base64url");

    createdUser = new User({
      name: employeeName,
      email: normalizedEmail,
      password: temporaryPassword,
      role: "Employee",
      department
    });

    await createdUser.save();

    const employee = new Employee({
      employeeId: employeeId.trim(),
      firstName,
      lastName,
      name: employeeName,
      email: normalizedEmail,
      department,
      designation,
      joiningDate,
      salary,
      user: createdUser._id
    });

    await employee.save();

    res.status(201).json({
      success: true,
      message: "Employee and login account created successfully",
      employee,
      loginDetails: {
        email: normalizedEmail,
        temporaryPassword
      }
    });
  } catch (error) {
    if (createdUser) {
      await User.findByIdAndDelete(createdUser._id).catch(() => {});
    }

    res.status(error.code === 11000 ? 400 : 500).json({
      success: false,
      message: error.code === 11000
        ? "Employee ID or email already exists"
        : error.message
    });
  }
};

// Get employee by ID
const getEmployeeById = async (req, res) => {
  try {
    const employee = await Employee.findById(req.params.id)
      .populate("user", "name email role");

    if (!employee) {
      return res.status(404).json({
        success: false,
        message: "Employee not found"
      });
    }

    res.status(200).json({
      success: true,
      employee
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Update employee profile
const updateEmployee = async (req, res) => {
  try {
    const allowedFields = [
      "employeeId",
      "firstName",
      "lastName",
      "name",
      "email",
      "department",
      "designation",
      "joiningDate",
      "salary"
    ];

    const updates = {};

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    });

    if (updates.email) {
      updates.email = updates.email.trim().toLowerCase();
    }

    if (updates.employeeId) {
      updates.employeeId = updates.employeeId.trim();
    }

    const employee = await Employee.findByIdAndUpdate(
      req.params.id,
      updates,
      { new: true, runValidators: true }
    ).populate("user", "name email role");

    if (!employee) {
      return res.status(404).json({
        success: false,
        message: "Employee not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Employee updated successfully",
      employee
    });
  } catch (error) {
    res.status(error.code === 11000 ? 400 : 500).json({
      success: false,
      message: error.code === 11000
        ? "Employee ID already exists"
        : error.message
    });
  }
};

// Delete employee profile
const deleteEmployee = async (req, res) => {
  try {
    const employee = await Employee.findByIdAndDelete(req.params.id);

    if (!employee) {
      return res.status(404).json({
        success: false,
        message: "Employee not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Employee record deleted successfully"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  getEmployees,
  addEmployee,
  getEmployeeById,
  updateEmployee,
  deleteEmployee
};
