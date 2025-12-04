import { Server } from "socket.io";
import http from "http";
import express from "express";
import Message from "../models/message.model.js"; // ADD THIS IMPORT

const app = express();
const PORT = process.env.Socket_PORT || "http://localhost:5173"

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: PORT,
    methods: ["GET", "POST"],
  },
});

// USER SOCKET MAPPING
const users = {};

// return socketId of a userId
export const getReceiverSocketId = (receiverId) => {
  return users[receiverId];
};

// SOCKET CONNECTION
io.on("connection", (socket) => {
  console.log("a user connected", socket.id);

  const userId = socket.handshake.query.userId;
  if (userId) {
    users[userId] = socket.id;
    console.log("Hello ", users);
  }

  // ONLINE USERS UPDATE
  io.emit("getOnlineUsers", Object.keys(users));

  // 🟩 MARK MESSAGES AS SEEN
  socket.on("markMessagesAsSeen", async ({ senderId, receiverId }) => {
    try {
      // Update messages in DB
      await Message.updateMany(
        {
          senderId,
          receiverId,
          seen: false,
        },
        { $set: { seen: true } }
      );

      // Notify sender that their messages were seen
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
    delete users[userId];
    io.emit("getOnlineUsers", Object.keys(users));
  });
});

export { app, io, server };
