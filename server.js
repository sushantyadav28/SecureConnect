
require("dotenv").config();
const adminRoutes = require("./routes/adminRoutes");

const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

// Database connection
const { connectDB } = require("./config/database");

// API routes
const authRoutes = require("./routes/authRoutes");
const noteRoutes = require("./routes/noteRoutes");

// Socket.IO chat
const initializeChat = require("./socket/chatSocket");

const app = express();

// Create HTTP server
const server = http.createServer(app);

// Create Socket.IO server
const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

// Initialize chat and JWT authentication
initializeChat(io);

// Middleware
app.use(express.json());

// Health check route
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "Server is healthy"
  });
});

// Home route
app.get("/", (req, res) => {
  res.send("Secure Connect API is running!");
});

// Authentication routes
app.use("/api/auth", authRoutes);

// Notes routes
app.use("/api/notes", noteRoutes);

app.use("/api/admin", adminRoutes);

// Start server
const startServer = async () => {
  try {
    await connectDB();

    const PORT = process.env.PORT || 5000;

    server.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
      console.log("Socket.IO server is ready");
    });

  } catch (error) {
    console.error("Server startup failed:", error);
    process.exit(1);
  }
};

startServer();
