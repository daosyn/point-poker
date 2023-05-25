<!-- Start of HTML -->
<template>
  <!-- Header and Logo -->
  <!-- <div class="header">
    <img alt="An image of the Slalom Logo" class="logo" :src="slalom_Logo" />
    <div class="title">Internal Planning Poker</div>
  </div> -->
  <!-- Explaination and intro -->
  <p class="summary">
    Planning poker is a system that aids businesses in collaboratively estimating story points.
    Each member of the team will have cards laid out in front of them in fibonacci sequence. Your solution
    owner will read out a story and it's acceptence criteria. Following that, each person will select a card with a
    number to express difficulty to finish each story. The team will then discuss their decision and together as a team
    declare a final card value.
  </p>
  <!-- Starting the connection options -->
  <div class="hostOrConnect"> Host or Connect to a Lobby?
    <button @click="toggleModal" class="hostButton">Host</button>
    <button @click="promptAntendee" class="connectButton">Connect</button>
    <div class="modal">
      <div class="modal-inner">
        <slot />
        <button class="modal-close">
          Close Modal
        </button>
      </div>
    </div>
  </div>
  <!-- Starting the side designs -->
  <img alt="An image of Slalom colored squiggly lines on the left" class="leftDesign" :src="slalom_Lines_06" />
  <img alt="An image of Slalom colored squiggly lines on the right" class="rightDesign" :src="slalom_Lines_07" />
  <!-- Starting the fibanacci sequence table -->
  <div class="rules">
    <div>
      <u>CARD ESTIMATE SIGNIFICANCE</u>
      <div>0 - No effort is required, but no business value is delivered</div>
      <div>1 - Extra Small, developers feel they understand story, One day to complete</div>
      <div>2 - Small, a little bit of thought required but hedging your bets if more difficult</div>
      <div>3 - Average, shouldn't need research to do but may need extra steps</div>
      <div>5 - Large, developers haven't done this very often or its complex work</div>
      <div>8 - Extra Large, will require more than 1 developer to finish in 2 weeks</div>
      <div>13 - Warning! Needs to be broken down over multiple sprints to finish</div>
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
      hostRoomnName: null,
      atendeeRoomName: null,
      atendeeUserName: null,
      hostUserName: null,
      showModal: false,

      slalom_Logo: slalom_Logo,
      slalom_Sans_Black: slalom_Sans_Black,
      slalom_Color_Bar: slalom_Color_Bar,
      slalom_Lines_06: Slalom_Lines_06,
      slalom_Lines_07: Slalom_Lines_07
    }
  },
  methods: {
    promptAntendee() {
      this.atendeeRoomName = prompt('What is the room name you want to join?');
      this.antendeeUserName = prompt('What is your username?');
      window.location.href = this.atendeeRoomName;
    },
    send(estimate) {
      alert(estimate)
    },
    showHostModal() {
      let element = this.$refs.modal.$el
      $(element).modal('show')
    },
    toggleModal(trigger) {
      this.showModal = true;

    }
  },
} 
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
  font-size: 28px;
  width: 60%;
  height: 140px;
  position: relative;
  font-family: Slalom_Sans_Black;
  border: gray solid 3px;
  background-color: #0c62fb;
  margin: auto;
  bottom: -150px;
  color: white;
  border-radius: 8px;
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
  border-radius: 8px;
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
  border-radius: 8px;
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
  border: 3px solid gray;
  background-color: #0c62fb;
  right: 0;
  padding: 5px;
  border-radius: 8px;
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
  bottom: 233px;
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