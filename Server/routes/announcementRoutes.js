const express = require("express");
const router = express.Router();

const {
  createAnnouncement,
  getAnnouncements,
  updateAnnouncement,
  deleteAnnouncement
} = require("../controllers/announcementController");

const authMiddleware = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

router.post("/", authMiddleware, authorizeRoles("HR"), createAnnouncement);
router.get("/", authMiddleware, getAnnouncements);
router.put("/:id", authMiddleware, authorizeRoles("HR"), updateAnnouncement);
router.delete("/:id", authMiddleware, authorizeRoles("HR"), deleteAnnouncement);

module.exports = router;
