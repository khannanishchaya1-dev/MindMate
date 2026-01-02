const express = require("express");
const protect = require("../middleware/auth");
const Folder = require("../models/folder");

const router = express.Router();

// CREATE FOLDER
router.post("/", protect, async (req, res) => {
  try {
    const folder = await Folder.create({
      user: req.user._id,
      name: req.body.name,
    });
    res.status(201).json(folder);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET USER FOLDERS
router.get("/", protect, async (req, res) => {
  try {
    const folders = await Folder.find({ user: req.user._id });
    res.json(folders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
