<script setup>
import { ref, onMounted, onUpdated } from "vue";
import {
  Chart,
  BarController,
  BarElement,
  CategoryScale,
  LinearScale,
} from "chart.js";

const room = useRoom();
const user = useUser();
const roomName = atob(useRoute().query.roomName);

const messageLog = useMessageLog();

const reveal = useReveal();
const revealConfirmed = useRevealConfirmed();

const selectedCard = useSelectedCard();

// the chatterColor array holds Slalom's brand colors, and we use colorPicker to set a specific index later
const chatterColor = ["#0C62FB", "#1BE1F2", "#FF4D5F", "#C7B9FF", "#DEFF4D"];
const colorPicker = useColorPicker();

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
        maintainAspectRatio: false,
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
    <Story :header="roomName" />
  </div>
  <div id="cardSection">
    <div id="pokerTable">
      <div class="row" v-if="reveal">
        <v-btn
          rounded="xl"
          v-if="revealConfirmed"
          class="tableButton"
          @click="goNextRound(roomName)"
        >
          Next Round
        </v-btn>
        <v-btn
          rounded="xl"
          v-else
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

    <!-- <div class="row"> -->
    <div v-if="!revealConfirmed" class="row">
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

    <div class="row" v-else>
      <div id="analysis">
        <div class="row justify-content-between">
          <div id="chartContainer" class="col-6">
            <canvas
              id="resultsChart"
              aria-label="Point Distribution Chart"
              role="img"
            ></canvas>
          </div>
          <div class="col-6">
            <!-- NCB: need to make this responsive lol -->
            <v-card id="chatterBox">
              <v-card-text>
                <div class="font-weight-bold ms-1 mb-2">Chatter</div>
                <v-timeline density="compact" align="start">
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
                      <div>{{ message }}</div>
                    </div>
                  </v-timeline-item>
                </v-timeline>
              </v-card-text>
            </v-card>
          </div>
        </div>
      </div>
    </div>
    <!-- </div> -->

    <div class="row" v-if="!revealConfirmed">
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
</template>

<style scoped>
#messageInput {
  display: block;
  width: 100%;
  font-family: Montserrat;
}

.messageBox {
  display: block;
  width: 100%;
}

h2 {
  font-family: "Montserrat";
  width: 100%;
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
  margin-bottom: 4%;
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

/* NCB: need to make accessible/focus-able */
#chatterBox {
  height: 30vh;
  width: 30vh;
  overflow: auto;
}

#analysis {
  margin-top: 6%;
  margin-bottom: 2%;
}

#chartContainer {
  height: 30vh;
  border-radius: 5px;
  box-shadow: 0px 2px 1px -1px var(--v-shadow-key-umbra-opacity, rgba(0, 0, 0, 0.2)),
    0px 1px 1px 0px var(--v-shadow-key-penumbra-opacity, rgba(0, 0, 0, 0.14)),
    0px 1px 3px 0px var(--v-shadow-key-penumbra-opacity, rgba(0, 0, 0, 0.12));
}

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

#pokerTable {
  min-height: 15vh;
  position: relative;
}
</style>
