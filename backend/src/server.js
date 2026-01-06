const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: { origin: "*" },
});

io.on("connection", (socket) => {
  socket.on("join-room", (roomId) => {
    socket.join(roomId);
    socket.to(roomId).emit("user-joined", socket.id);

    socket.on("signal", (data) => {
      socket.to(roomId).emit("signal", {
        from: socket.id,
        signal: data,
      });
    });
  });
});

server.listen(5001, () => {
  console.log("WebRTC signaling server running on 5001");
});
