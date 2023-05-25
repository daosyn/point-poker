<template>
  <div>
    <p>
      <button @click="connect">connect</button>
      <button @click="disconnect">disconnect</button>
    </p>
    <p v-if="socket">connected with socket id {{ socket.id }}</p>
    <p>
      <button @click="send(1)">1</button>
      <button @click="send(3)">3</button>
      <button @click="send(5)">5</button>
      <button @click="send(8)">8</button>
    </p>
    {{ estimates }}
  </div>
</template>

<script>
import { io } from "socket.io-client";

export default {
  data() {
    return {
      connected: false,
      currEstimate: null,
      estimates: [],
      socket: null,
      URL:
        process.env.NODE_ENV === "production"
          ? undefined
          : "http://localhost:3001",
    };
  },
  methods: {
    connect() {
      this.socket = io(this.URL);

      this.socket.on("connect", () => {
        this.connected = true;
      });

      this.socket.on("disconnect", () => {
        this.connected = false;
        this.estimates = [];
        console.log("disconnected");
      });

      this.socket.on("estimates", (estimates) => {
        this.estimates = estimates;
        console.log(estimates);
      });
    },
    disconnect() {
      this.socket.disconnect();
      this.socket = null;
      this.estimates = [];
    },
    send(estimate) {
      if (!this.socket) {
        alert("please connect!");
        return;
      }
      console.log(`sending ${estimate}`);
      this.socket.emit("estimate", estimate);
    },
  },
};
</script>
