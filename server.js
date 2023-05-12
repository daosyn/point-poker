const express = require("express");
const { createServer } = require("http");
const { Server } = require("socket.io");

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: "*",
  },
});

let votes = [];

io.on("connection", (socket) => {
  socket.emit("votes", votes);
  socket.on("vote", (vote) => {
    console.log(`received vote ${vote}`);
    votes.push(vote);
    io.emit("votes", votes);
    console.log(`current votes: ${votes}`);
  });
  socket.on("disconnect", () => {
    // votes = [];
    io.emit("votes", votes);
  });
});

io;

httpServer.listen(3001, () => {
  console.log("server started");
});
