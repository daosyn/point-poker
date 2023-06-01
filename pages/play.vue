<script setup>
import { ref } from "vue";

const room = useRoom();
const reveal = useReveal();
const user = useUser();
const roomName = useRoute().query.roomName;
onMounted(() =>
  user !== "" && roomName ? connect(user.value, roomName) : navigateTo("/")
);

const selectedCard = ref("nothing");
const cardsUp = ref(true);

// Each card has a number and a flag to denote if you should see the number or the back of the card (once a card has been selected you don't see any of the other numbers anymore)
const cards = ref([
  {
    cardNumber: "1",
    cardSideUp: true,
  },
  {
    cardNumber: "2",
    cardSideUp: true,
  },
  {
    cardNumber: "3",
    cardSideUp: true,
  },
  {
    cardNumber: "5",
    cardSideUp: true,
  },
  {
    cardNumber: "8",
    cardSideUp: true,
  },
  {
    cardNumber: "13",
    cardSideUp: true,
  },
]);

// A computed array to change the 'cardSideUp' flag value for the cards the user *doesn't* pick
const cardsWithSelected = computed(() => {
  if (selectedCard.value != "nothing") {
    if (cardsUp.value) {
      for (let card in cards.value) {
        if (selectedCard.value != cards.value[card].cardNumber) {
          cards.value[card].cardSideUp = false;
        }
      }
    }
  }
  // create a new array so that Vue recognizes the change. It's not enough to just adjust the value
  // NCB: see if there's a more efficient way of doing this? maybe with .match or something?
  let shuffledCards = cards.value;
  return shuffledCards;
});

// failed (so far) attempt at not having the point numbers display immediately upon render
const mounted = ref(false);
onMounted(() => setTimeout(() => (mounted.value = true), 2000));

// // placeholder for users & their selections
// const players = ref([{ sessionId: '1', name: 'Nora Byrd', card: '5' }, { sessionId: '2', name: 'Brandon Dao', card: '5' }, { sessionId: '3', name: 'Jordan Hare', card: '8' }])

const handleSelectedCard = (cardNo) => {
  selectedCard.value = cardNo;
  // use sessionStorage for name and room
  estimate(cardNo, user.value, roomName);
};
</script>

<template>
  <div class="pokerTable">
    <div class="row" id="pageTop">
      <div class="col-12">
        <h2>Welcome to "{{ roomName }}"</h2>
        <h2 v-if="selectedCard != 'nothing'">
          You selected {{ selectedCard }}!
        </h2>
        <h2 v-else>Pick a card, any card!</h2>
      </div>
    </div>
    <div class="row">
      <TransitionGroup id="cardTable" tag="span" name="cardShuffle" appear>
        <span v-for="[user, estimate] in room" :key="user" class="tableCard">
          <label>{{ user }}</label>
          <Card
            v-if="estimate"
            :pointNumber="estimate"
            :cardSideUp="reveal"
            style="width: 100%"
          />
        </span>
      </TransitionGroup>
    </div>
    <div class="row">
      <!-- NCB: note: this transition isn't working and is also the bane of my existence -->
      <!-- <TransitionGroup tag="Card" name="cardShuffle" appear> -->
      <section id="myCards">
        <Card
          @pickedCard="handleSelectedCard"
          @cardSide="
            (side) => {
              cardsUp = side.value;
            }
          "
          v-for="card in cardsWithSelected"
          :key="card.cardNumber"
          :pointNumber="card.cardNumber"
          :cardSideUp="card.cardSideUp"
        />
      </section>
      <!-- </TransitionGroup> -->
    </div>
  </div>
</template>

<style scoped>
h2 {
  font-family: "Montserrat";
  width: 100%;
}

#pageTop {
  margin-top: 3%;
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
