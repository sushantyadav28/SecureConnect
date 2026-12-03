
const { io } = require("socket.io-client");

// Paste your login JWT here
const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjZiMDk0MDBiMGZiNGQ3MzE5YzE1YjI4MiIsInJvbGUiOiJhZG1pbiIsImlhdCI6MTc5NjI4OTUyMCwiZXhwIjoxNzk2Mzc1OTIwfQ.UtWlNrF4ldofOoIprWCUYnInrPeM2ZNlEWYP7B58FwI";

const socket = io("http://localhost:5000", {
  auth: { token }
});

socket.on("connect", () => {
  console.log("Admin connected!");

  socket.emit("join_room", "general", (response) => {
    console.log("Room response:", response);

    socket.emit("send_message", {
      room: "general",
      message: "Hello! I am admin  "
    });
  });
});

socket.on("receive_message", (data) => {
  console.log("New message:", data);
});

socket.on("connect_error", (error) => {
  console.log("Connection error:", error.message);
});
