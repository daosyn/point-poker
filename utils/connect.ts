import { io } from "socket.io-client";

const socket = io();

export function connect(user: string, roomToJoin: string) {
  const room = useRoom();
  const messageLog = useMessageLog();
  const reveal = useReveal();
  const revealConfirmed = useRevealConfirmed();
  const selectedCard = useSelectedCard();
  socket.emit("join-room", user, roomToJoin);

  socket.on("update-message-log", (newMessageArr) => {
    messageLog.value = newMessageArr;
  });
  socket.on("update-room", (updatedRoom) => {
    room.value = updatedRoom;
  });
  socket.on("set-reveal", (newValue) => {
    reveal.value = newValue;
  });
  socket.on("set-confirm-reveal", (newValue) => {
    revealConfirmed.value = newValue;
  });
  socket.on("reset-selected", () => {
    selectedCard.value = "";
  });
}

export function sendMessage(user: string, roomName: string, message: string) {
  socket.emit("send-message", user, roomName, message);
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
