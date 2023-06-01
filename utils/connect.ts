import { io } from "socket.io-client";

const socket = io();

export function connect(user: string, roomToJoin: string) {
  const room = useRoom();
  const reveal = useReveal();
  socket.emit("join-room", user, roomToJoin);

  socket.on("update-room", (updatedRoom) => {
    room.value = updatedRoom;
  });
  socket.on("reveal", () => {
    reveal.value = true;
  });
}

export function estimate(estimate: number, user: string, roomName: string) {
  socket.emit("send-estimate", estimate, user, roomName);
}
