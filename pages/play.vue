<script setup>
import { ref, onMounted, onUpdated } from "vue";
import {
  Chart,
  BarController,
  BarElement,
  CategoryScale,
  LinearScale,
} from "chart.js";

// variables from shared state
const room = useRoom();
const user = useUser();
const roomName = atob(useRoute().query.roomName);
const messageLog = useMessageLog();
const reveal = useReveal();
const revealConfirmed = useRevealConfirmed();
const selectedCard = useSelectedCard();
const colorPicker = useColorPicker();

// the chatterColor array holds Slalom's brand colors, and we use the colorPicker variable above set a specific index later
const chatterColor = ["#0C62FB", "#1BE1F2", "#FF4D5F", "#C7B9FF", "#DEFF4D"];

// each card has a number and a flag to denote if you should see the number or the back of the card
const cards = ref([]);
const message = ref("");

// TODO: consider configuring
const values = ["1", "2", "3", "5", "8"];

onMounted(() => {
  // connect user to room
  user.value !== "" && roomName
    ? connect(user.value, roomName)
    : navigateTo("/");

  values.forEach((cardValue, idx) =>
    setTimeout(() => {
      cards.value.push(cardValue);
    }, idx * 500)
  );
});

onUpdated(() => {
  if (revealConfirmed.value) {
    let delayed;
    Chart.register(BarController, BarElement, CategoryScale, LinearScale);
    const results = values.flatMap((value) => {
      let count = 0;
      room.value.forEach((user) => {
        // user[1] is the user's estimate
        if (user[1] === value) {
          count++;
        }
      });
      return count;
    });
    new Chart(document.getElementById("resultsChart"), {
      type: "bar",
      data: {
        labels: values,
        datasets: [
          {
            label: "# of Votes",
            data: results,
            borderWidth: 1,
            backgroundColor: "#0C62FB",
            animation: {
              y: {
                duration: 1000,
              },
            },
          },
        ],
      },
      options: {
        maintainAspectRatio: true,
        apectRatio: 1 | 1,
        scales: {
          y: {
            beginAtZero: true,
          },
        },
        ticks: {
          stepSize: 1,
        },
      },
    });
  } else {
    let chartStatus = Chart.getChart("resultsChart");
    if (chartStatus != undefined) {
      chartStatus.destroy();
    }
  }
});

// A computed array to change the 'cardSideUp' flag value for the cards the user *doesn't* pick
// const cardsWithSelected = computed(() => {
//   // if cards have been revealed, disallow user from selecting a card
//   // we will not need this later
//   // instead, switch card hand to a bar chart displaying distribution of votes
//   if (revealConfirmed.value) {
//     cards.value.forEach((card) => (card.cardSideUp = false));

//     // for (let card in cards.value) {
//     //   if (selectedCard.value != cards.value[card].cardValue) {
//     //     cards.value[card].cardSideUp = false;
//     //   }
//     // }
//   }
//   return cards.value;
// });

const handleSendMessage = () => {
  // every time someone sends a message, we iterate through the Slalom colors
  let color = colorPicker.value;
  colorPicker.value == 4 ? (color = 0) : (color += 1);
  sendColorNumber(roomName, color);
  sendMessage(user.value, roomName, message.value, color);
  message.value = "";
};
const handleSelectedCard = (cardNo) => {
  selectedCard.value = cardNo;
  // use sessionStorage for name and room
  estimate(cardNo, user.value, roomName);
};
const goNextRound = (roomName) => {
  resetState(roomName);
};
</script>

<template>
  <div class="row justify-content-center" id="pageTop">
    <Story :room="roomName" />
  </div>
  <!-- There's one section of the template for before the cards have been revealed, i.e. when revealConfirmed is false, where the user has a hand of cards & facedown cards are displayed. The other section is for after the cards have been revealed and the analysis chart and chatter is displayed. -->
  <div v-if="!revealConfirmed" id="cardSection">
    <div id="pokerTable">
      <div class="row justify-content-center" v-if="reveal">
        <v-btn
          rounded="xl"
          class="tableButton"
          @click="confirmReveal(roomName)"
        >
          Reveal
        </v-btn>
      </div>
      <div class="row justify-content-center">
        <div class="col-10" id="cardTable">
          <TransitionGroup name="cardShuffle">
            <span
              v-for="[user, estimate] in room"
              :key="user"
              class="tableCard"
            >
              <span class="userName"
                ><label v-if="user === room[0][0]" class="hostName">{{
                  user
                }}</label>
                <label v-else>{{ user }}</label>
              </span>
              <MiniCard
                v-if="estimate"
                :pointNumber="estimate"
                :cardSideUp="revealConfirmed"
                :isMovable="false"
                :isPicked="false"
              />
            </span>
          </TransitionGroup>
        </div>
      </div>
    </div>

    <div class="row">
      <div id="myCards">
        <TransitionGroup name="cardLayout">
          <Card
            @pickedCard="handleSelectedCard"
            v-for="card in cards"
            :key="card"
            :pointNumber="card"
            :cardSideUp="true"
            :isMovable="selectedCard !== card"
            :isPicked="selectedCard === card"
          />
        </TransitionGroup>
      </div>
    </div>

    <div class="row">
      <div id="messageInput">
        <v-input title="Message Input">
          <v-text-field
            id="messageInputField"
            v-model="message"
            label="Leave a Message"
            @keyup.enter="handleSendMessage"
            size="50"
          ></v-text-field>
        </v-input>
      </div>
    </div>
  </div>
  <div v-if="revealConfirmed" class="col-10" id="revealConfirmed">
    <div id="resultsSection">
      <div id="pokerTable">
        <div class="row justify-content-center">
          <v-btn
            rounded="xl"
            class="tableButton"
            @click="goNextRound(roomName)"
          >
            Next Round
          </v-btn>
        </div>
        <div class="row justify-content-center">
          <div id="cardTable">
            <TransitionGroup name="cardShuffle">
              <span
                v-for="[user, estimate] in room"
                :key="user"
                class="tableCard"
              >
                <span class="userName"
                  ><label>{{ user }}</label></span
                >
                <MiniCard
                  v-if="estimate"
                  :pointNumber="estimate"
                  :cardSideUp="revealConfirmed"
                  :isMovable="false"
                  :isPicked="false"
                />
              </span>
            </TransitionGroup>
          </div>
        </div>
      </div>

      <div class="row justify-content-center" id="chartContainer">
        <canvas
          id="resultsChart"
          aria-label="Point Distribution Chart"
          role="img"
        ></canvas>
      </div>
    </div>
    <div id="chatterSection">
      <v-card id="chatterBox">
        <v-card-text>
          <div class="font-weight-bold ms-1 mb-2">
            <h6>Chatter</h6>
          </div>
          <v-timeline v-if="messageLog" density="compact" align="start">
            <v-timeline-item
              v-for="{ user, message, dotColor } in messageLog"
              :key="message"
              :dot-color="chatterColor[dotColor]"
              size="x-small"
            >
              <div class="mb-4">
                <div class="font-weight-normal">
                  <strong>{{ user }}</strong>
                </div>
                <div class="font-weight-normal">
                  <p class="messageContent">
                    {{ message }}
                  </p>
                </div>
              </div>
            </v-timeline-item>
          </v-timeline>
          <p v-else>No Comments Yet!</p>
        </v-card-text>
      </v-card>
    </div>
  </div>
</template>

<style scoped>
/* misc styles */

h2 {
  font-family: Montserrat;
  width: 100%;
}

h6 {
  text-align: center;
  font-family: Montserrat;
  font-weight: 600;
}

ul {
  list-style-type: none;
}

#pageTop {
  margin-top: 1%;
}

.tableButton {
  color: white;
  background-color: #0c62fb;
  width: 200px;
  animation: glow 1s infinite alternate;
  margin-bottom: 2%;
  font-weight: bold;
}

@keyframes glow {
  from {
    box-shadow: 0 0 10px -10px #1be0f27a;
  }

  to {
    box-shadow: 0 0 10px 10px #1be0f27a;
  }
}

#cardTable {
  display: flex;
  column-gap: 2%;
  justify-content: center;
}

#cardSection {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.tableCard {
  width: 90px;
  text-align: center;
}

/* animations for mini cards */

.cardShuffle-enter-active,
.cardShuffle-leave-active {
  transition: all 1s ease;
}

.cardShuffle-enter-from,
.cardShuffle-leave-to {
  transform: translateY(150px);
}

#myCards {
  margin-top: 15%;
  display: flex;
  flex-direction: row;
  justify-content: center;
  margin-bottom: 5%;

  @media screen and (max-width: 780px) {
    flex-wrap: wrap;
  }

  position: relative;
}

/* larger card animations */

.cardLayout-enter-active {
  transition: all 3s ease;
}

.cardLayout-enter-from {
  opacity: 0;
  transform: translateX(150px);
}

.cardLayout-enter-to {
  opacity: 1;
}

.userName {
  text-align: center;
  font-family: "Montserrat";
}

#analysis {
  margin-top: 6%;
  margin-bottom: 2%;
}

#pokerTable {
  height: 50%;
}

#resultsSection {
  width: 70%;
  max-height: 60vh;
  border-radius: 5px;
  padding-top: 1%;
  box-shadow: 0px 2px 1px -1px var(--v-shadow-key-umbra-opacity, rgba(0, 0, 0, 0.2)),
    0px 1px 1px 0px var(--v-shadow-key-penumbra-opacity, rgba(0, 0, 0, 0.14)),
    0px 1px 3px 0px var(--v-shadow-key-penumbra-opacity, rgba(0, 0, 0, 0.12));
  margin-right: 1%;
}

#chatterSection {
  width: 30%;
  height: 60vh;
}

#chatterBox {
  height: 60vh;
  /* width: 100%; */
  overflow: auto;
}

.messageContent {
  display: flex;
  flex-wrap: wrap;
  word-break: break-word;
}

#revealConfirmed {
  margin: auto;
  display: flex;
  flex-direction: row;
  justify-content: center;
}

#chartContainer {
  height: 50%;
}

/* message input box styles */

#messageInput {
  display: block;
  width: 100%;
  font-family: Montserrat;
}

.messageBox {
  display: block;
  width: 100%;
}

/* additional media queries */

@media screen and (max-width: 576px) {
  #revealConfirmed {
    flex-direction: column;
    row-gap: 2%;
  }

  #resultsSection,
  #chatterSection {
    width: 100%;
    margin-top: 2%;
  }
}

.hostName {
  text-align: center;
  font-family: "Montserrat";
  color: red;
  font-weight: bold;
}
</style>
