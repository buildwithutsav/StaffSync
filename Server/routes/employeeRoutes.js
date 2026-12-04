const express = require("express");
const router = express.Router();

const {
  getEmployees,
  addEmployee,
  getEmployeeById,
  updateEmployee,
  deleteEmployee
} = require("../controllers/employeeController");

const authMiddleware = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

// All authenticated users can view employees
router.get("/", authMiddleware, getEmployees);
router.get("/:id", authMiddleware, getEmployeeById);

// Only HR can manage employee records
router.post("/", authMiddleware, authorizeRoles("HR"), addEmployee);
router.put("/:id", authMiddleware, authorizeRoles("HR"), updateEmployee);
router.delete("/:id", authMiddleware, authorizeRoles("HR"), deleteEmployee);

module.exports = router;
