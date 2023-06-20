import { io } from "socket.io-client";

const socket = io();

export function connect(user: string, roomToJoin: string) {
  const room = useRoom();
  const messageLog = useMessageLog();
  const reveal = useReveal();
  const revealConfirmed = useRevealConfirmed();
  const selectedCard = useSelectedCard();
  const storyTitle = useStoryTitle();
  const enterStory = useEnterStory();
  const colorPicker = useColorPicker();
  socket.emit("join-room", user, roomToJoin);

  socket.on("update-message-log", (newMessageArr) => {
    messageLog.value = newMessageArr;
  });
  socket.on("update-room", (updatedRoom) => {
    room.value = updatedRoom;
  });
  socket.on("update-color-picker", (color) => {
    colorPicker.value = color;
  });
  socket.on("update-story", (story) => {
    storyTitle.value = story;
  });
  socket.on("update-enter-story", (storyBoolean) => {
    enterStory.value = storyBoolean;
  });
  socket.on("reveal", () => {
    reveal.value = true;
  });
  socket.on("confirm-reveal", () => {
    revealConfirmed.value = true;
  });
  socket.on("reset-state", () => {
    reveal.value = false;
    revealConfirmed.value = false;
    selectedCard.value = "";
    storyTitle.value = "";
    enterStory.value = true;
  });
}

export function sendColorNumber(roomName: string, colorNumber: number) {
  socket.emit("send-color-number", roomName, colorNumber);
}

export function sendStory(roomName: string, story: string) {
  socket.emit("send-story", roomName, story);
}

export function sendEnterStory(roomName: string, storyBoolean: boolean) {
  socket.emit("send-enter-story", roomName, storyBoolean);
}

export function sendMessage(
  user: string,
  roomName: string,
  message: string,
  dotColor: number
) {
  socket.emit("send-message", user, roomName, message, dotColor);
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
