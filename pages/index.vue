<!-- Start of HTML -->
<template>
  <div class="holdingContainer">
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
        <button @click="showModal" class="hostButton">Host</button>
        <button @click="showModal" class="connectButton">Connect</button>
      </div>
      <Modal v-show="isModalVisable" @close="closeModal" />
    </div>

    <!-- Starting the fibanacci sequence table -->
    <div class="rules">
      <div>
        <u style="font-size: 25px"><strong>CARD SIGNIFICANCE!</strong></u>
        <div>
          0 - No effort is required, but no business value is delivered
        </div>
        <div>
          1 - Extra Small, developers feel they understand story, one day to complete
        </div>
        <div>
          2 - Small, a little bit of thought required, hedging your bets if more difficult
        </div>
        <div>
          3 - Average, shouldn't need research to do but may need extra steps
        </div>
        <div>
          5 - Large, developers haven't done this very often or its complex work
        </div>
        <div>
          8 - Extra Large, will require more than 1 developer to finish in 2 weeks
        </div>
        <div>
          13 - Warning! Needs to be broken down over multiple sprints to finish
        </div>
      </div>
    </div>
  </div>
  <!-- Starting the side designs -->
  <img class="leftDesign" :src="slalom_Lines_06" alt="left confetti lines" />
  <img class="rightDesign" :src="slalom_Lines_07" alt="right confetti lines" />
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
      isModalVisable: false,
      slalom_Logo: slalom_Logo,
      slalom_Sans_Black: slalom_Sans_Black,
      slalom_Color_Bar: slalom_Color_Bar,
      slalom_Lines_06: Slalom_Lines_06,
      slalom_Lines_07: Slalom_Lines_07,
    };
  },
  methods: {
    showModal() {
      this.isModalVisable = true;
    },
    closeModal() {
      this.isModalVisable = false;
    }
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
  flex: 1;
}

.hostOrConnect {
  text-align: center;
  align-items: center;
  font-size: 37px;
  width: 60%;
  font-weight: bolder;
  font-family: Slalom_Sans_Black;
  border: gray solid 3px;
  background-color: #0c62fb;
  margin: auto;
  color: white;
  display: flex;
  flex: 1;
  flex-direction: column;
  margin-bottom: 3%;
  margin-top: 3%;
  padding: 15px;
}

.hostButton {
  font-family: Slalom_Sans_Black;
  background-color: white;
  height: 65px;
  width: 225px;
  font-size: 26px;
  position: relative;
  color: black;
  border: white solid 3px;
  bottom: -100px;
  flex: 1;
  flex-direction: row;
  margin-right: 50px;
  margin-top: 10px;
  top: -5px;
}

.hostButton:hover {
  background-color: rgb(194, 186, 186);
  border-color: #deff4e;
}

.connectButton {
  font-family: Slalom_Sans_Black;
  height: 65px;
  width: 225px;
  font-size: 26px;
  background-color: white;
  color: black;
  position: relative;
  border: white solid 3px;
  bottom: -10px;
  flex: 1;
  flex-direction: row;
  top: -5px;
  margin-left: 50px;
}

.connectButton:hover {
  background-color: rgb(194, 186, 186);
  border-color: #deff4e;
}

.summary {
  width: 50%;
  padding-right: 10px;
  padding-left: 10px;
  text-align: center;
  font-size: 15px;
  font-family: Slalom_Sans_Black;
  border: #ff4d5f solid 3px;
  font-style: italic;
  bottom: -20px;
  display: flex;
  margin: auto;
  flex: 1;
  flex-direction: column;
  padding: 10px;
}

.rules {
  width: 50%;
  text-align: center;
  font-size: 13px;
  font-family: Slalom_Sans_Black;
  color: white;
  margin: auto;
  border: gray solid 3px;
  background-color: #0c62fb;
  justify-content: center;
  display: flex;
  flex: 1;
  padding: 10px;
}

.leftDesign {
  position: relative;
  height: 50%;
  width: 20%;
  left: -6%;
  top: -500px;
  display: flex;
}

.rightDesign {
  position: relative;
  height: 50%;
  width: 20%;
  right: -85%;
  top: -900px;
}

.holdingContainer {
  max-width: 100%;
  display: flex;
  flex-direction: column;
}

/* Used for the Slalom font */
@font-face {
  font-family: "Slalom_Sans_Black";
  src: url(assets/fonts/SlalomSans-Black.otf);
}
</style>
