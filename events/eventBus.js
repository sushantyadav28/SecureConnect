
const EventEmitter = require("events");

const eventBus = new EventEmitter();

// User registration event
eventBus.on("userRegistered", (user) => {
  console.log("EVENT: New user registered:", user.email);
});

// Note creation event
eventBus.on("noteCreated", (note) => {
  console.log("EVENT: New note created:", note.title);
});

// Chat message event
eventBus.on("messageSent", (data) => {
  console.log(
    `EVENT: User ${data.sender} sent a message in ${data.room}`
  );
});

module.exports = eventBus;
