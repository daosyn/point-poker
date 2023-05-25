import { Server } from "socket.io";

export default (_: any, nuxt: any) => {
  nuxt.hook("listen", (server: any) => {
    const io = new Server(server, {
      cors: {
        origin: "*",
      },
    });

    nuxt.hook("close", () => io.close());

    // estimates will be organized in maps per room,
    // with room name being the object key
    // and username being the map key
    let estimateMapping = Object.create({});
    // e.g.
    // { "example room": [{ user: "Brandon", estimate: 5 }, { user: "Matt", estimate: 3 }] }

    io.on("connection", (socket) => {
      socket.on("join-room", (roomName) => {
        socket.join(roomName);
        if (!estimateMapping[roomName]) {
          // initialize map for room
          // assuming first user is solution owner who is "hosting"
          // TODO: make this more robust
          estimateMapping[roomName] = { size: 0, estimates: [] };
        } else {
          // new user has joined room
          estimateMapping[roomName].size++;
        }
      });
      socket.on("estimate", (estimate, user, roomName) => {
        const estimates = estimateMapping[roomName].estimates;
        const userFound = estimates.find((e: any) => e.user === user);
        if (!userFound) {
          estimates.push({ user, estimate });
        } else {
          userFound.estimate = estimate;
        }
        // disabling this for demo
        // if (estimateMapping[roomName].size === estimates.length) {
        // everyone has voted, emit result to all users in room
        io.to(roomName).emit("estimates", estimates);
        // }
      });
      socket.on("disconnect", () => {
        // handle removing the user from the room, etc.
        estimateMapping = Object.create({});
      });
    });
  });
};
