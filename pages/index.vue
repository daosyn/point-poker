<template>
    <div>
      <p>
        <button @click="setHost">host</button>
        <button @click="promptIp" :disabled="hostIp">connect</button>
      <div v-if="hostIp">ip is {{ hostIp }}</div>
      </p>
      <p>
        <button @click="send(1)">1</button>
        <button @click="send(3)">3</button>
        <button @click="send(5)">5</button>
        <button @click="send(8)">8</button>
      </p>
    </div>
  </template>
  
  <script>
  // import { createServer } from "http";
  // import { Server } from "socket.io";
  
  export default {
    data() {
      return {
        isHost: false,
        hostIp: null
      }
    },
    methods: {
      promptIp() {
        this.hostIp = prompt('enter host ip')
      },
      send(estimate) {
        alert(estimate)
      },
      setHost() {
        this.isHost = true
        // const httpServer = createServer();
        // const io = new Server(httpServer, { /* options */ });
  
        // io.on("connection", (socket) => {
        //   // ...
        // });
  
        // httpServer.listen(3001);
        this.hostIp = 3001;
      }
    }
  }
  </script>
  