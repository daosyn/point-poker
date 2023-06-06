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
            backgroundColor: "blue",
          },
        ],
      },
      options: {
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
  sendMessage(user.value, roomName, message.value);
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
  <div class="pokerTable">
    <div class="row" id="pageTop">
      <div class="col-12">
        <h1>room name: {{ roomName }}</h1>
      </div>
    </div>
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
        <!-- this is breaking the reset currently -->
        <!-- <TransitionGroup name="cardShuffle"> -->
        <Card
          @pickedCard="handleSelectedCard"
          v-for="card in cards"
          :key="card"
          :pointNumber="card"
          :cardSideUp="true"
          :isMovable="selectedCard !== card"
          :isPicked="selectedCard === card"
        />
        <!-- </TransitionGroup> -->
      </section>
      <canvas id="resultsChart" v-else></canvas>
    </div>
    <div class="row" v-if="revealConfirmed">
      <ul>
        <li v-for="{ user, message } in messageLog">
          {{ user }}: {{ message }}
        </li>
      </ul>
    </div>
    <div class="row">
      <input
        type="text"
        v-model="message"
        @keyup.enter="handleSendMessage"
        style="background-color: aqua"
      />
    </div>
  </div>
</template>

<style scoped>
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
  background-color: blue;
  width: 200px;
  border-radius: 5px;
  animation: glow 1s infinite alternate;
}
@keyframes glow {
  from {
    box-shadow: 0 0 10px -10px lightblue;
  }
  to {
    box-shadow: 0 0 10px 10px lightblue;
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

thead {
  font-family: "Montserrat";
  font-size: 1.25em;
}

/* NCB: below seems to be getting duplicated in the compiled css. also getting deprecated message about the above use of deep, so should probably be refactored */
th.text-left:deep {
  font-weight: 600 !important;
}

tbody tr {
  font-family: "Montserrat";
}

tbody {
  border: 0 1 grey !important;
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
  margin-top: 25%;
  display: flex;
  flex-direction: row;
  justify-content: center;
  margin-bottom: 15%;

  @media screen and (max-width: 780px) {
    flex-wrap: wrap;
  }
}
</style>
