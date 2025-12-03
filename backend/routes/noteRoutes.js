// routes/noteRoutes.js
const express = require("express");
const Note = require("../models/Note");

const router = express.Router();

// GET /api/notes - get all notes
router.get("/", async (req, res) => {
  try {
    const notes = await Note.find().sort({ createdAt: -1 });
    res.json(notes);
  } catch (err) {
    console.error("GET /api/notes error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// POST /api/notes - create a new note
router.post("/", async (req, res) => {
  try {
    console.log("POST /api/notes body:", req.body);
    const { title, content } = req.body;

    if (!title || !content) {
      return res
        .status(400)
        .json({ message: "Title and content are required" });
    }

    const note = await Note.create({ title, content });
    res.status(201).json(note);
  } catch (err) {
    console.error("POST /api/notes error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// DELETE /api/notes/:id - delete a note
router.delete("/:id", async (req, res) => {
  try {
    const note = await Note.findByIdAndDelete(req.params.id);
    if (!note) return res.status(404).json({ message: "Note not found" });
    res.json({ message: "Note deleted" });
  } catch (err) {
    console.error("DELETE /api/notes/:id error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
