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
const story = `Look it's a story!`;

const messageLog = useMessageLog();

const reveal = useReveal();
const revealConfirmed = useRevealConfirmed();

const selectedCard = useSelectedCard();

// the chatterColor array holds Slalom's brand colors, and we use colorPicker to set a specific index later
const chatterColor = ["#0C62FB", "#1BE1F2", "#FF4D5F", "#C7B9FF", "#DEFF4D"];
let colorPicker = 0;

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
  colorPicker == 4 ? (colorPicker = 0) : (colorPicker += 1);
  sendMessage(user.value, roomName, message.value, colorPicker);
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
    <Story :header="roomName" :content="story" />
  </div>
  <div class="pokerTable">
    <div class="row" v-if="reveal">
      <button
        v-if="revealConfirmed"
        class="tableButton"
        @click="goNextRound(roomName)"
      >
        Next Round
      </button>
      <button v-else class="tableButton" @click="confirmReveal(roomName)">
        Reveal
      </button>
    </div>
    <div class="row">
      <span id="cardTable">
        <TransitionGroup name="cardShuffle">
          <span v-for="[user, estimate] in room" :key="user" class="tableCard">
            <label>{{ user }}</label>
            <Card
              v-if="estimate"
              :pointNumber="estimate"
              :cardSideUp="revealConfirmed"
              style="width: 100%"
              :isMovable="false"
              :isPicked="false"
            />
          </span>
        </TransitionGroup>
      </span>
    </div>
    <div class="row">
      <section v-if="!revealConfirmed" id="myCards">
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
      </section>
      <section v-else id="analysis">
        <div class="row justify-content-between">
          <div id="chartContainer" class="col-6">
            <canvas id="resultsChart"></canvas>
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
      </section>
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
</template>

<style scoped>
#messageInput {
  display: block;
  width: 100%;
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
  margin-top: 3%;
}

.tableButton {
  color: white;
  background-color: #0c62fb;
  width: 200px;
  border-radius: 5px;
  animation: glow 1s infinite alternate;
}

@keyframes glow {
  from {
    box-shadow: 0 0 10px -10px #1be1f2;
  }

  to {
    box-shadow: 0 0 10px 10px #1be1f2;
  }
}

#cardTable {
  display: inline-flex;
}

.pokerTable {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.tableCard {
  width: 100px;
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
  margin-bottom: 10%;

  @media screen and (max-width: 780px) {
    flex-wrap: wrap;
  }
}

/* NCB: need to make accessible/focus-able */
#chatterBox {
  height: 30vh;
  width: 30vh;
  overflow: auto;
}

#analysis {
  margin-top: 2%;
  margin-bottom: 2%;
}

#chartContainer {
  height: 30vh;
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
</style>
