const eventBus = require("../events/eventBus");
const jwt = require("jsonwebtoken");

const initializeChat = (io) => {
  // JWT authentication for Socket.IO
  io.use((socket, next) => {
    const token = socket.handshake.auth.token;

    if (!token) {
      return next(new Error("Authentication token required"));
    }

    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      socket.user = decoded;

      next();
    } catch (error) {
      next(new Error("Invalid or expired token"));
    }
  });

  // Handle authenticated connections
  io.on("connection", (socket) => {
    console.log("Authenticated user connected:", socket.user.id);

    // Join chat room
    socket.on("join_room", (room, callback) => {
      if (room !== "general") {
        return callback?.({
          success: false,
          message: "Invalid room",
        });
      }

      socket.join(room);

      console.log(`${socket.user.id} joined ${room}`);

      callback?.({
        success: true,
        message: `Joined ${room}`,
      });
    });

    // Send message
    socket.on("send_message", (data) => {
      if (
        !data.room ||
        data.room !== "general" ||
        typeof data.message !== "string" ||
        !data.message.trim()
      ) {
        return;
      }

      const messageData = {
        sender: socket.user.id,
        message: data.message.trim(),
        room: data.room,
        timestamp: new Date(),
      };

      // Broadcast message
      io.to(data.room).emit("receive_message", messageData);

      // Trigger EventEmitter event
      eventBus.emit("messageSent", messageData);
    });

    // Disconnect
    socket.on("disconnect", () => {
      console.log("User disconnected:", socket.user.id);
    });
  });
};

module.exports = initializeChat;
