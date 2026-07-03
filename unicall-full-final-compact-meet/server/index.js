import express from "express";
import http from "http";
import { Server } from "socket.io";

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: { origin: "*", methods: ["GET", "POST"] }
});

const rooms = new Map();

function getRoomUsers(roomId) {
  return Array.from(rooms.get(roomId) || []);
}

io.on("connection", (socket) => {
  socket.on("join-room", ({ roomId, name, mode }) => {
    socket.join(roomId);
    socket.data.roomId = roomId;
    socket.data.name = name;
    socket.data.mode = mode;

    if (!rooms.has(roomId)) rooms.set(roomId, new Set());

    const existingUsers = getRoomUsers(roomId)
      .filter((id) => id !== socket.id)
      .map((id) => {
        const peer = io.sockets.sockets.get(id);
        return {
          socketId: id,
          name: peer?.data?.name || "Peserta",
          mode: peer?.data?.mode || "unknown"
        };
      });

    rooms.get(roomId).add(socket.id);
    socket.emit("existing-users", existingUsers);
    socket.to(roomId).emit("user-joined", { socketId: socket.id, name, mode });
  });

  socket.on("offer", ({ to, offer }) => {
    io.to(to).emit("offer", { from: socket.id, offer, name: socket.data.name, mode: socket.data.mode });
  });

  socket.on("answer", ({ to, answer }) => {
    io.to(to).emit("answer", { from: socket.id, answer });
  });

  socket.on("ice-candidate", ({ to, candidate }) => {
    io.to(to).emit("ice-candidate", { from: socket.id, candidate });
  });

  socket.on("chat-message", ({ roomId, message }) => {
    io.to(roomId).emit("chat-message", {
      id: Date.now() + Math.random(),
      senderId: socket.id,
      senderName: socket.data.name || "Peserta",
      senderMode: socket.data.mode || "unknown",
      text: message,
      createdAt: new Date().toISOString()
    });
  });

  socket.on("disconnect", () => {
    const roomId = socket.data.roomId;
    if (!roomId) return;
    const room = rooms.get(roomId);
    if (room) {
      room.delete(socket.id);
      if (room.size === 0) rooms.delete(roomId);
    }
    socket.to(roomId).emit("user-left", { socketId: socket.id });
  });
});

const PORT = process.env.PORT || 3001;
server.listen(PORT, () => console.log(`UNICALL signaling server: http://localhost:${PORT}`));
