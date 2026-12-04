const express = require("express");
const router = express.Router();

const {
  createAnnouncement,
  getAnnouncements,
  deleteAnnouncement
} = require("../controllers/announcementController");

const authMiddleware = require("../middleware/authMiddleware");

router.post("/", authMiddleware, createAnnouncement);
router.get("/", authMiddleware, getAnnouncements);
router.delete("/:id", authMiddleware, deleteAnnouncement);

module.exports = router;
