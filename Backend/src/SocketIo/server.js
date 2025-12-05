// socket/server.js
import { Server } from "socket.io";
import http from "http";
import express from "express";
import Message from "../models/message.model.js";

const app = express();             // ONLY express app
const server = http.createServer(app);

let io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE"],
  },
});

const users = {};

// Exported helper
export const getReceiverSocketId = (receiverId) => {
  return users[receiverId];
};

// SOCKET CONNECTION
io.on("connection", (socket) => {
  console.log("a user connected", socket.id);

  const userId = socket.handshake.query.userId;
  if (userId) {
    users[userId] = socket.id;
  }

  io.emit("getOnlineUsers", Object.keys(users));

  // MARK MESSAGES AS SEEN
  socket.on("markMessagesAsSeen", async ({ senderId, receiverId }) => {
    try {
      await Message.updateMany(
        { senderId, receiverId, seen: false },
        { $set: { seen: true } }
      );

      const senderSocketId = users[senderId];

      if (senderSocketId) {
        io.to(senderSocketId).emit("messagesSeen", {
          senderId,
          receiverId,
        });
      }
    } catch (err) {
      console.log("Error marking messages as seen:", err);
    }
  });

  // DISCONNECT
  socket.on("disconnect", () => {
    console.log("a user disconnected", socket.id);

    for (const id in users) {
      if (users[id] === socket.id) {
        delete users[id];
        break;
      }
    }

    io.emit("getOnlineUsers", Object.keys(users));
  });
});

// Export everything
export { app, io, server };
