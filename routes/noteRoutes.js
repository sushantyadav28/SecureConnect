const express = require("express");
const { ObjectId } = require("mongodb");

const authMiddleware = require("../middleware/authMiddleware");
const eventBus = require("../events/eventBus");

const {
  createNote,
  getUserNotes,
  getNoteById,
  updateNote,
  deleteNote,
} = require("../models/noteModel");

const router = express.Router();

// All notes routes require authentication
router.use(authMiddleware);

// CREATE NOTE
router.post("/", async (req, res) => {
  try {
    const { title, content } = req.body;

    if (!title || !content) {
      return res.status(400).json({
        message: "Title and content are required",
      });
    }

    const note = {
      title: title.trim(),
      content: content.trim(),
      userId: new ObjectId(req.user.id),
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const result = await createNote(note);

    // Trigger EventEmitter event
    eventBus.emit("noteCreated", note);

    res.status(201).json({
      message: "Note created successfully",
      note: {
        _id: result.insertedId,
        ...note,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to create note",
      error: error.message,
    });
  }
});

// GET ALL USER NOTES
router.get("/", async (req, res) => {
  try {
    const notes = await getUserNotes(req.user.id);

    res.status(200).json({
      message: "Notes fetched successfully",
      count: notes.length,
      notes,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch notes",
      error: error.message,
    });
  }
});

// GET SINGLE NOTE
router.get("/:id", async (req, res) => {
  try {
    if (!ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        message: "Invalid note ID",
      });
    }

    const note = await getNoteById(req.params.id, req.user.id);

    if (!note) {
      return res.status(404).json({
        message: "Note not found",
      });
    }

    res.status(200).json({
      message: "Note fetched successfully",
      note,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch note",
      error: error.message,
    });
  }
});

// UPDATE NOTE
router.put("/:id", async (req, res) => {
  try {
    if (!ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        message: "Invalid note ID",
      });
    }

    const { title, content } = req.body;

    if (
      (title !== undefined && (typeof title !== "string" || !title.trim())) ||
      (content !== undefined &&
        (typeof content !== "string" || !content.trim()))
    ) {
      return res.status(400).json({
        message: "Title and content must be non-empty strings",
      });
    }

    if (title === undefined && content === undefined) {
      return res.status(400).json({
        message: "Provide a title or content to update",
      });
    }

    const updatedData = {};

    if (title !== undefined) {
      updatedData.title = title.trim();
    }

    if (content !== undefined) {
      updatedData.content = content.trim();
    }

    const result = await updateNote(req.params.id, req.user.id, updatedData);

    if (result.matchedCount === 0) {
      return res.status(404).json({
        message: "Note not found",
      });
    }

    res.status(200).json({
      message: "Note updated successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to update note",
      error: error.message,
    });
  }
});

// DELETE NOTE
router.delete("/:id", async (req, res) => {
  try {
    if (!ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        message: "Invalid note ID",
      });
    }

    const result = await deleteNote(req.params.id, req.user.id);

    if (result.deletedCount === 0) {
      return res.status(404).json({
        message: "Note not found",
      });
    }

    res.status(200).json({
      message: "Note deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to delete note",
      error: error.message,
    });
  }
});

module.exports = router;
