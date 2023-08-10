<script>
import Navbar from "./Dropdown/Navbar.vue";
import io from "socket.io-client";

//access the server
const socket = io("http://localhost:3000");
let currentRooms = [];

//update the current rooms array in the current instance
socket.on("receive-rooms", (room) => {
  for (let i = 0; i < room.length; i++) {
    if (!currentRooms.includes(room[i])) {
      currentRooms[i] = room[i];
    }
  }
});

//update the new server with the rooms that are available
socket.on("connect", () => {
  socket.emit("roomJoined");
});

//removes the rooms from the currentRooms array when session is ended
socket.on("disconnected", (room) => {
  if (currentRooms.length === 1) {
    currentRooms = [];
  } else {
    console.log("room closed is: " + room);
    const index = currentRooms.indexOf(room);
    console.log("index of " + room + " is " + index);
    currentRooms = currentRooms.splice(index, 1);
  }
  socket.emit("room_closed", currentRooms);
});

export default {
  data() {
    return {
      testroom: currentRooms,
    };
  },
  name: "Modal",

  methods: {
    close() {
      this.$emit("close");
    },
    async promptConnection() {
      const user = useUser();
      user.value = this.nameValue;
      await navigateTo(`/play?roomName=${btoa(this.roomValue)}`);
      //trigger roomJoined event in socket.io.ts
      socket.emit("roomJoined");
    },
    promptConnectionFromDropdown(room) {
      const user = useUser();
      user.value = this.nameValue;
      console.log("room name in Modal is " + room);
      navigateTo(`/play?roomName=${btoa(room)}`);
    },
  },
  components: {
    Navbar,
  },
}
</script>

<template>
  <div class="modal-backdrop">
    <div class="modal">
      <header>
        <button type="button" class="btn-close" @click="close">X</button>
      </header>

      <section class="modal-body">
        <slot name="body">
          What is the room name?
<<<<<<< HEAD
          <input type="text" id="roomTitle" placeholder="Your room name.." v-model="roomValue" />
=======
          <input
            type="text"
            id="roomTitle"
            placeholder="Your room name.."
            v-model="roomValue"
          />
          <div>
            <Navbar
              @room-name="promptConnectionFromDropdown"
              :testroom="testroom"
            ></Navbar>
          </div>
>>>>>>> main
        </slot>

        <div class="modal-your-name">
          What is your name?
          <input type="text" id="userName" placeholder="Your name.." v-model="nameValue" onkeydown="if(event.keyCode == 13)document.getElementById('buttonNext').click()"/>
        </div>
      </section>
      <footer class="modal-footer">
        <button type="button" class="btn-leave" @click="close">Leave</button>
        <button type="button" class="btn-next" id="buttonNext" @click="promptConnection">
          Next
        </button>
      </footer>
    </div>
  </div>
</template>

<style scoped>
.modal-backdrop {
  position: fixed;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.3);
  display: flex;
  justify-content: center;
  align-items: center;
}

.modal {
  position: fixed;
  background: #ffffff;
  box-shadow: 2px 2px 20px 1px;
  overflow-x: auto;
  display: flex;
  left: 30%;
  top: 25%;
  flex-direction: column;
  width: 40%;
  height: 50%;
}

.modal-footer {
  border-top: 1px solid #eeeeee;
  flex-direction: row;
  justify-content: flex-end;
}

.modal-body {
  position: relative;
  padding: 20px 10px;
  color: black;
  font-family: Slalom_Sans_Black;
  bottom: -20%;
  display: flex;
  justify-content: space-around;
  flex-direction: column;
  align-items: center;
  row-gap: 35%;
  font-size: 20px;
}

.btn-close {
  position: absolute;
  top: 0;
  right: 10px;
  border: none;
  font-size: 20px;
  padding: 10px;
  cursor: pointer;
  font-weight: bold;
  color: #0c62fb;
  background: transparent;
  padding: 5px;
}

.btn-leave {
  position: relative;
  color: white;
  background-color: #0c62fb;
  border: 1px solid gray;
  border-radius: 2px;
  width: 15%;
  padding: 3px;
  font-family: Slalom_Sans_Black;
  left: -68%;
  font-size: 20px;
  padding: 5px;
}

.btn-next {
  position: relative;
  color: white;
  background-color: #0c62fb;
  border: 1px solid gray;
  border-radius: 2px;
  width: 15%;
  padding: 3px;
  font-family: Slalom_Sans_Black;
  right: 0%;
  font-size: 20px;
  padding: 5px;
}

.modal-your-name {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  row-gap: 50px;
  bottom: 50%;
  width: 100%;
}

input[type="text"] {
  position: relative;
  display: flex;
  width: 40%;
  border: 2px solid #0c62fb;
  border-radius: 4px;
  top: -30%;
}
</style>
