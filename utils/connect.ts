import { io } from "socket.io-client";

const socket = io();

export function connect(user: string, roomToJoin: string) {
  const room = useRoom();
  const reveal = useReveal();
  const revealConfirmed = useRevealConfirmed();
  socket.emit("join-room", user, roomToJoin);

  socket.on("update-room", (updatedRoom) => {
    room.value = updatedRoom;
  });
  socket.on("set-reveal", (newValue) => {
    reveal.value = newValue;
  });
  socket.on("set-confirm-reveal", (newValue) => {
    revealConfirmed.value = newValue;
  });
}

export function confirmReveal(roomName: string) {
  socket.emit("confirm-reveal", roomName);
}

export function estimate(estimate: number, user: string, roomName: string) {
  socket.emit("send-estimate", estimate, user, roomName);
}

export function resetState(roomName: string) {
  socket.emit("reset-state", roomName);
}
