<script setup>
import { ref } from "vue";

const room = useRoom();
const reveal = useReveal();
const user = useUser();
const roomName = useRoute().query.roomName;

const selectedCard = ref("nothing");
const cardsUp = ref(true);

// each card has a number and a flag to denote if you should see the number or the back of the card
const cards = ref([]);

onMounted(() => {
  // connect user to room
  user !== "" && roomName ? connect(user.value, roomName) : navigateTo("/");

  // TODO: consider configuring
  const values = ["1", "2", "3", "5", "8"];
  values.forEach((cardValue, idx) =>
    setTimeout(() => {
      cards.value.push({ cardValue, cardSideUp: true });
    }, idx * 500)
  );
});

// A computed array to change the 'cardSideUp' flag value for the cards the user *doesn't* pick
const cardsWithSelected = computed(() => {
  if (selectedCard.value != "nothing") {
    if (cardsUp.value) {
      for (let card in cards.value) {
        if (selectedCard.value != cards.value[card].cardValue) {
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
      <TransitionGroup id="myCards" tag="section" name="cardShuffle" appear>
        <Card
          @pickedCard="handleSelectedCard"
          @cardSide="
            (side) => {
              cardsUp = side.value;
            }
          "
          v-for="card in cardsWithSelected"
          :key="card.cardValue"
          :pointNumber="card.cardValue"
          :cardSideUp="card.cardSideUp"
        />
      </TransitionGroup>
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
