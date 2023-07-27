import { Server } from "socket.io";

export default (_: any, nuxt: any) => {
  nuxt.hook("listen", (server: any) => {
    const io = new Server(server);

    nuxt.hook("close", () => io.close());

    // 1:1 mapping of each socket id to a nickname
    let idMapping = new Map();

    // one singular object of rooms
    // rooms are maps with users being the key and the estimate being the value
    let rooms = Object.create({});
    // e.g.
    // { "example room": [{ user: "Brandon", estimate: 5 }, { user: "Matt", estimate: 3 }] }

    //save rooms because I (Kuba) was having a hard time accessing the object above for rooms
    let roomNames: any[] = [];

    // creating yet another object for messages...
    let messages = Object.create({});

    io.on("connection", (socket) => {
      const emitToRoom = (roomName: string) =>
        // maps need to be serialized to send back to client
        io.to(roomName).emit("update-room", [...rooms[roomName].entries()]);

      socket.on("join-room", (user, roomName) => {
        socket.join(roomName);
        if (!rooms[roomName]) {
          // initialize map for room
          // assuming first user is solution owner who is "hosting"
          // TODO: make this more robust
          rooms[roomName] = new Map();
          messages[roomName] = [];
          rooms[roomName].set(user, null);
        } else {
          // new user has joined room
          rooms[roomName].set(user, null);
          io.to(roomName).emit("update-message-log", messages[roomName]);
        }
        idMapping.set(socket.id, { user, roomName });
        emitToRoom(roomName);
        //push new rooms to array that goes back to client
        if (!roomNames.includes(roomName)) {
          roomNames.push(roomName);
        }
        io.emit("receive-rooms", roomNames);
      });

      socket.on("send-message", (user, roomName, message, dotColor) => {
        messages[roomName].push({ user, message, dotColor });
        io.to(roomName).emit("update-message-log", messages[roomName]);
      });

      //event that triggers room updates in sockets
      socket.on("roomJoined", () => {
        io.emit("receive-rooms", roomNames);
      });

      //event that triggers room updates in sockets when a room is removed
      socket.on("room_closed", (data) => {
        roomNames = data;
      });

      socket.on("send-color-number", (roomName, colorNumber) => {
        io.to(roomName).emit("update-color-picker", colorNumber);
      });

      socket.on("send-story", (roomName, story) => {
        io.to(roomName).emit("update-story", story);
      });

      socket.on("send-enter-story", (roomName, enterStory) => {
        io.to(roomName).emit("update-enter-story", enterStory);
      });

      const hasNulls = (map: Map<string, number>) => {
        for (let [_k, v] of map) {
          if (v === null) {
            return true;
          }
        }
        return false;
      };
      socket.on("send-estimate", (estimate, user, roomName) => {
        rooms[roomName].set(user, estimate);
        emitToRoom(roomName);
        if (!hasNulls(rooms[roomName])) {
          // everyone has voted, ready to reveal result to all users in room
          io.to(roomName).emit("reveal");
        }
      });

      socket.on("confirm-reveal", (roomName) =>
        io.to(roomName).emit("confirm-reveal")
      );

      socket.on("reset-state", (roomName) => {
        io.to(roomName).emit("reset-state");
        rooms[roomName].forEach((_value: any, user: string) =>
          rooms[roomName].set(user, null)
        );
        emitToRoom(roomName);
      });

      socket.on("disconnect", () => {
        // handle removing the user from the room
        const { user, roomName } = idMapping.get(socket.id);
        rooms[roomName].delete(user);
        emitToRoom(roomName);
        idMapping.delete(socket.id);
        // if no more users in room, delete messages
        if (rooms[roomName].size === 0) {
          delete messages[roomName];
        }
        //handle removing room from rooms array
        io.emit("disconnected", roomName);
      });
    });
  });
};
