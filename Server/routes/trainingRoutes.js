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

router.post("/", authMiddleware, authorizeRoles("HR"), createTraining);
router.get("/", authMiddleware, getTrainings);
router.post("/:id/register", authMiddleware, registerForTraining);
router.post("/:id/assign", authMiddleware, authorizeRoles("HR"), assignTraining);

module.exports = router;
