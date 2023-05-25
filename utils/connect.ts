import { io } from "socket.io-client";

const socket = io("http://localhost:3000");

export function connect(room: string) {
  const estimates = useEstimates();
  socket.emit("join-room", room);
  socket.on("connect", () => {});

  socket.on("disconnect", () => {});

  socket.on("estimates", (newEstimates) => {
    // update estimates
    estimates.value = newEstimates;
  });
}

// TODO: not sure if needed
// export function disconnect() {};

export function estimate(estimate: number, user: string, roomName: string) {
  socket.emit("estimate", estimate, user, roomName);
}
