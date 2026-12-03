const { getDB } = require("../config/database");
const { ObjectId } = require("mongodb");

const getNotesCollection = () => {
  return getDB().collection("notes");
};

// CREATE NOTE
const createNote = async (note) => {
  return await getNotesCollection().insertOne(note);
};

// GET ALL NOTES OF A USER
const getUserNotes = async (userId) => {
  return await getNotesCollection()
    .find({ userId: new ObjectId(userId) })
    .sort({ createdAt: -1 })
    .toArray();
};

// GET SINGLE NOTE
const getNoteById = async (noteId, userId) => {
  return await getNotesCollection().findOne({
    _id: new ObjectId(noteId),
    userId: new ObjectId(userId),
  });
};

// UPDATE NOTE
const updateNote = async (noteId, userId, updatedData) => {
  return await getNotesCollection().updateOne(
    {
      _id: new ObjectId(noteId),
      userId: new ObjectId(userId),
    },
    {
      $set: {
        ...updatedData,
        updatedAt: new Date(),
      },
    },
  );
};

// DELETE NOTE
const deleteNote = async (noteId, userId) => {
  return await getNotesCollection().deleteOne({
    _id: new ObjectId(noteId),
    userId: new ObjectId(userId),
  });
};

module.exports = {
  createNote,
  getUserNotes,
  getNoteById,
  updateNote,
  deleteNote,
};
