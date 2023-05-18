<template padding-left="0px">
  <!-- Header and Logo -->
  <div class="header"><img class="logo" :src="slalom_Logo" />Internal Planning Poker </div>
  <!-- Explaination and intro -->
  <p class="summary">
    Planning poker is a system that aids businesses in collaboratively estimating story points.
    Each member of the team will have cards laid out in front of them in fibonacci sequence. Your solution
    owner will read out a story and the acceptence criteria. Following that, each person will select a card with a
    number to express difficulty to finish each story.
  </p>
  <!-- Starting the connection options -->
  <div class="hostOrConnect"> Host or Connect to a Table?
    <div>
      <button @click="setHost" class="hostButton">Host</button>
      <button @click="promptHost" :disabled="hostIp" class="connectButton">Connect</button>
    </div>
  </div>
  <!-- Starting the fibanacci sequence table -->
  <div class="rules">
    <p>
    <u><strong>CARD MEANINGS!</strong></u>
    <div><strong>0</strong> - No effort is required, but no business value delivered</div>
    <div><strong>1</strong> - Extra Small, developers feel they understand story, One day to complete</div>
    <div><strong>2</strong> - Small, a little bit of thought required but hedging your bets if more difficult </div>
    <div><strong>3</strong> - Average, shouldn't need research to do but may need extra steps </div>
    <div><strong>5</strong> - Large, developers haven't done this very often or its complex work</div>
    <div><strong>8</strong> - Extra Large, will require more than 1 developer to finish in 2 weeks </div>
    <div><strong>13</strong> - Warning! Needs to be broken down over multiple sprints to finish </div>
    </p>
  </div>
  <!-- Creating the footer image -->
  <div class="footer">
    <img :src="slalom_Color_Bar" height="40" width="100%" />
  </div>
</template>

<script>

import slalom_Logo from "assets/images/Slalom_Logo.png";
import slalom_Color_Bar from "assets/images/Slalom_Color_Bar.png";
import slalom_Sans_Black from "assets/fonts/SlalomSans-Black.otf"

export default {
  data() {
    return {
      isHost: false,
      hostIp: null,
      slalom_Logo: slalom_Logo,
      slalom_Color_Bar: slalom_Color_Bar
    }
  },
  methods: {
    promptHost() {
      this.hostIp = prompt('Please Enter Room Name');
      this.hostIp = prompt('What is your username?');
      window.location.href = 'play'
    },
    send(estimate) {
      alert(estimate)
    },
    setHost() {
      this.isHost = true
      this.isHost = prompt('What is your username?');
      this.isHost = prompt('What would you like to name the lobby?');
      window.location.href = 'play'
    }
  },
} 
</script>

<!-- Starting the CSS and styling -->
<style scoped>
.header {
  font-weight: bold;
  text-align: center;
  background-color: blue;
  color: white;
  font-size: 36px;
  font-family: Slalom_Sans_Black;
  width: 100%;
  height: 50px;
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
  background-color: rgb(69, 112, 222);
  margin: auto;
  bottom: -150px;
  color: white;
}

.hostButton {
  font-family: Slalom_Sans_Black;
  background-color: rgb(91, 255, 247);
  height: 75px;
  width: 225px;
  font-size: 20px;
}

.connectButton {
  font-family: Slalom_Sans_Black;
  height: 75px;
  width: 225px;
  font-size: 20px;
  background-color: lightgray;
}

.summary {
  width: flex;
  padding-right: 10px;
  padding-left: 10px;
  text-align: center;
  font-size: 18px;
  font-family: Slalom_Sans_Black;
  border: lightcoral solid 3px;
}

.rules {
  bottom: -245px;
  width: 70%;
  height: 200px;
  text-align: center;
  font-size: 15px;
  font-family: Slalom_Sans_Black;
  color: white;
  margin: auto;
  position: relative;
  border: gray solid 3px;
  background-color: rgb(69, 112, 222);
  right: 0;

}

.logo {
  height: 35px;
  width: 130px;
  position: relative;
  left: -26%;
  padding-bottom: 2.5px;
  padding-top: 2.5px;
  top: -5px;
}

.footer {
  position: relative;
  height: 10px;
  width: 100%;
  bottom: -256px;
  left: 0px;
}

@font-face {
  font-family: "Slalom_Sans_Black";
  src: url(assets/fonts/SlalomSans-Black.otf);
}
</style>