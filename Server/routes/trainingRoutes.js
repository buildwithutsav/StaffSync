const express = require("express");
const router = express.Router();

const {
  createTraining,
  getTrainings,
  registerForTraining
} = require("../controllers/trainingController");

const authMiddleware = require("../middleware/authMiddleware");

router.post("/", authMiddleware, createTraining);
router.get("/", authMiddleware, getTrainings);
router.post("/:id/register", authMiddleware, registerForTraining);

module.exports = router;
