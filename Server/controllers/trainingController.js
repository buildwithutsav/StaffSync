const Training = require("../models/Training");

// Create training
const createTraining = async (req, res) => {
  try {
    const training = new Training(req.body);
    await training.save();

    res.status(201).json({
      success: true,
      message: "Training created successfully",
      training
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get all trainings
const getTrainings = async (req, res) => {
  try {
    const trainings = await Training.find()
      .populate("participants", "name email")
      .sort({ date: 1 });

    res.status(200).json({
      success: true,
      trainings
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Register for training
const registerForTraining = async (req, res) => {
  try {
    const training = await Training.findById(req.params.id);

    if (!training) {
      return res.status(404).json({
        success: false,
        message: "Training not found"
      });
    }

    if (!training.participants.includes(req.user._id)) {
      training.participants.push(req.user._id);
      await training.save();
    }

    res.status(200).json({
      success: true,
      message: "Registered for training successfully",
      training
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  createTraining,
  getTrainings,
  registerForTraining
};
