
const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");
const { getDB } = require("../config/database");

const router = express.Router();

// Admin-only route
router.get(
  "/users",
  authMiddleware,
  roleMiddleware("admin"),
  async (req, res) => {
    try {
      const users = await getDB()
        .collection("users")
        .find({})
        .project({ password: 0 })
        .toArray();

      res.status(200).json({
        success: true,
        count: users.length,
        users
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Failed to fetch users"
      });
    }
  }
);

module.exports = router;
