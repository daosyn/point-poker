<!-- Start of HTML -->
<template>
  <p class="summary">
    Planning poker is a system that aids businesses in collaboratively
    estimating story points. Each member of the team will have cards laid out in
    front of them in fibonacci sequence. Your solution owner will read out a
    story and the acceptence criteria. Following that, each person will select a
    card with a number to express difficulty to finish each story.
  </p>
  <!-- Starting the connection options -->
  <div class="hostOrConnect">
    Host or Connect to a Table?
    <div>
      <button @click="promptHost" class="hostButton">Host</button>
      <button @click="promptAttendee" class="connectButton">Connect</button>
      <!-- <div class="modal">
        <div class="modal-inner">
          <slot />
          <button class="modal-close">
            Close Modal
          </button>
        </div>
      </div> -->
    </div>
  </div>
  <!-- Starting the side designs -->
  <img class="leftDesign" :src="slalom_Lines_06" alt="left confetti lines" />
  <img class="rightDesign" :src="slalom_Lines_07" alt="right confetti lines" />
  <!-- Starting the fibanacci sequence table -->
  <div class="rules">
    <div>
      <u><strong>CARD SIGNIFICANCE!</strong></u>
      <div>
        <strong>0</strong> - No effort is required, but no business value is
        delivered
      </div>
      <div>
        <strong>1</strong> - Extra Small, developers feel they understand story,
        One day to complete
      </div>
      <div>
        <strong>2</strong> - Small, a little bit of thought required but hedging
        your bets if more difficult
      </div>
      <div>
        <strong>3</strong> - Average, shouldn't need research to do but may need
        extra steps
      </div>
      <div>
        <strong>5</strong> - Large, developers haven't done this very often or
        its complex work
      </div>
      <div>
        <strong>8</strong> - Extra Large, will require more than 1 developer to
        finish in 2 weeks
      </div>
      <div>
        <strong>13</strong> - Warning! Needs to be broken down over multiple
        sprints to finish
      </div>
    </div>
  </div>
  <!-- Creating the footer image -->
  <!-- <div class="footer">
    <img alt="An image of Slalom colored footer bar" :src="slalom_Color_Bar" height="40" width="100%" />
  </div> -->
</template>

<!-- Start the script that runs the program -->
<script>
import slalom_Logo from "assets/images/Slalom_Logo.png";
import slalom_Color_Bar from "assets/images/Slalom_Color_Bar.png";
import Slalom_Lines_06 from "assets/images/Slalom_Lines_06.svg";
import Slalom_Lines_07 from "assets/images/Slalom_Lines_07.svg";
import slalom_Sans_Black from "assets/fonts/SlalomSans-Black.otf";

export default {
  data() {
    return {
      isHost: false,
      hostRoomName: null,
      attendeeRoomName: null,
      slalom_Logo: slalom_Logo,
      slalom_Sans_Black: slalom_Sans_Black,
      slalom_Color_Bar: slalom_Color_Bar,
      slalom_Lines_06: Slalom_Lines_06,
      slalom_Lines_07: Slalom_Lines_07,
    };
  },
  methods: {
    async promptAttendee() {
      const user = useUser();
      this.attendeeRoomName = prompt("What is the room name you want to join?");
      user.value = prompt("What is your username?");
      await navigateTo(`/play?roomName=${this.attendeeRoomName}`);
    },
    send(estimate) {
      alert(estimate);
    },
    async promptHost() {
      // let element = this.$refs.modal.$el
      // $(element).modal('show')
      const user = useUser();
      this.isHost = true;
      this.hostRoomName = prompt("What would you like to name the lobby?");
      user.value = prompt("What is your username?");
      await navigateTo(`/play?roomName=${this.hostRoomName}`);
    },
    toggleModal(trigger) {
      this.showModal = true;
    },
  },
};
</script>

<!-- Starting the CSS and styling -->
<style scoped>
.header {
  font-weight: bold;
  text-align: center;
  background-color: #0c62fb;
  color: white;
  font-size: 36px;
  font-family: Slalom_Sans_Black;
  width: 100%;
  height: 55px;
  position: relative;
  padding-bottom: 5px;
  top: -5px;
  flex-flow: row wrap;
}

.hostOrConnect {
  text-align: center;
  align-items: center;
  font-size: 25px;
  width: 60%;
  height: 140px;
  position: relative;
  font-weight: bolder;
  font-family: Slalom_Sans_Black;
  border: gray solid 3px;
  background-color: #0c62fb;
  margin: auto;
  bottom: -150px;
  color: white;
}

.hostButton {
  font-family: Slalom_Sans_Black;
  background-color: #1be1f2;
  height: 75px;
  width: 225px;
  font-size: 26px;
  position: relative;
  left: -5%;
  border: white solid 3px;
}

.hostButton:hover {
  background-color: gray;
  border-color: #deff4e;
}

.connectButton {
  font-family: Slalom_Sans_Black;
  height: 75px;
  width: 225px;
  font-size: 26px;
  background-color: lightgray;
  position: relative;
  left: 5%;
  border: white solid 3px;
}

.connectButton:hover {
  background-color: gray;
  border-color: #deff4e;
}

.summary {
  width: flex;
  padding-right: 10px;
  padding-left: 10px;
  text-align: center;
  font-size: 18px;
  font-family: Slalom_Sans_Black;
  border: #ff4d5f solid 3px;
  font-style: italic;
  position: relative;
  bottom: -20px;
}

.rules {
  bottom: 250px;
  width: 50%;
  height: 190px;
  text-align: center;
  font-size: 15px;
  font-family: Slalom_Sans_Black;
  color: white;
  margin: auto;
  position: relative;
  border: gray solid 3px;
  background-color: #0c62fb;
  right: 0;
}

.logo {
  height: 35px;
  width: 130px;
  position: relative;
  left: -43%;
  padding-bottom: 2.5px;
  padding-top: 2.5px;
  top: -5px;
}

.footer {
  position: relative;
  height: 1px;
  width: 100%;
  bottom: 235px;
  left: 0px;
}

.title {
  position: relative;
  top: -55px;
}

.leftDesign {
  position: relative;
  height: 500px;
  top: -100px;
  width: 20%;
}

.rightDesign {
  position: relative;
  height: 500px;
  top: -100px;
  width: 20%;
  right: -875px;
}

.modal {
  position: fixed;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 99;
  background-color: rbga(0, 0, 0, 0, 2);

  display: flex;
  align-items: center;
  justify-content: center;
}

.modal-inner {
  background: white;
  padding: 32px;
}

/* Used for the Slalom font */
@font-face {
  font-family: "Slalom_Sans_Black";
  src: url(assets/fonts/SlalomSans-Black.otf);
}
</style>
