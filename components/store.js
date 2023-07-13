import { reactive } from "vue";

const state = reactive({
  rooms: [],
});

const addRoom = (room) => {
  state.rooms.push(room);
};

const resetRoom = () => {
  state.rooms = [];
};

const getRoom = () => {
  return state.rooms;
};

export default {
  state: state,
  addRoom,
  resetRoom,
  getRoom,
};
