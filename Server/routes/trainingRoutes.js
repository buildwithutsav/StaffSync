const express = require("express");
const router = express.Router();

const {
  createTraining,
  getTrainings,
  registerForTraining,
  assignTraining
} = require("../controllers/trainingController");

const authMiddleware = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

// HR and Managers can create and assign training programs
router.post("/", authMiddleware, authorizeRoles("HR", "Manager"), createTraining);
router.get("/", authMiddleware, getTrainings);
router.post("/:id/register", authMiddleware, registerForTraining);
router.post("/:id/assign", authMiddleware, authorizeRoles("HR", "Manager"), assignTraining);

module.exports = router;
