<script setup>
import { ref } from "vue";

const roomName = Math.random() < 0.5 ? "Brandon's Test Room" : "The Real Room";
onMounted(() => {
    connect(roomName);
});
const estimates = useEstimates();
const user = useUser();

const num = Math.floor(Math.random() * 1000);
const pointNumbers = ref(["0", "1", "2", "3", "5", "8", "13", "21"]);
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

// NCB: placeholder for users & their selections
const players = ref([
    { sessionId: "1", name: "Nora Byrd", card: "5" },
    { sessionId: "2", name: "Brandon Dao", card: "5" },
    { sessionId: "3", name: "Jordan Hare", card: "8" },
]);

// // placeholder for users & their selections
// const players = ref([{ sessionId: '1', name: 'Nora Byrd', card: '5' }, { sessionId: '2', name: 'Brandon Dao', card: '5' }, { sessionId: '3', name: 'Jordan Hare', card: '8' }])

const handleSelectedCard = (cardNo) => {
    selectedCard.value = cardNo;
    // use sessionStorage for name and room
    estimate(cardNo, `Dummy ${num}`, roomName);
};
</script>

<template>
    <div class="pokerTable">
        <div class="row" id="pageTop">
            <div class="col-12">
                <h2>Welcome to "{{ roomName }}"</h2>
                <h2 v-if="selectedCard != 'nothing'">You selected {{ selectedCard }}!</h2>
                <h2 v-else>Pick a card, any card!</h2>
            </div>
        </div>
        <div class="row">
            <section id="cardTable">
                <!-- <v-table
                hover="true"
                class="rounded-xl"
                height="200px"
                :fixedHeader="true"
              >
                <thead>
                  <tr class="font-weight-bold">
                    <th class="text-left">Name</th>
                    <th class="text-left">Point Estimate</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="estimate in estimates" :key="estimate.user">
                    <td>{{ estimate.user }}</td>
                    <td>{{ estimate.estimate }}</td>
                  </tr>
                </tbody>
              </v-table> -->
            </section>
        </div>
        <div class="row">
            <!-- NCB: note: this transition isn't working and is also the bane of my existence -->
            <TransitionGroup tag="Card" name="cardShuffle" appear>
                <section id="myCards">
                    <Card @pickedCard="handleSelectedCard" @cardSide="
                        (side) => {
                            cardsUp = side.value;
                        }
                    " v-for="card in cardsWithSelected" :key="card.cardNumber" :pointNumber="card.cardNumber"
                        :cardSideUp="card.cardSideUp" />
                </section>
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

.pokerTable {
    display: flex;
    flex-direction: column;
    align-items: center;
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

.cardShuffle-enter-from {
    opacity: 0;
}

.cardShuffle-enter-to {
    opacity: 1;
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
