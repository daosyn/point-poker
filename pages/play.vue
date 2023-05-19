<script setup>

const selectedCard = ref('nothing')

const cardsUp = ref(true)

// Each card has a number and a flag to denote if you should see the number or the back of the card (once a card has been selected you don't see any of the other numbers anymore)
const cards = ref([
    {
        cardNumber: '1',
        cardSideUp: true
    },
    {
        cardNumber: '2',
        cardSideUp: true
    },
    {
        cardNumber: '3',
        cardSideUp: true
    },
    {
        cardNumber: '5',
        cardSideUp: true
    },
    {
        cardNumber: '8',
        cardSideUp: true
    },
    {
        cardNumber: '13',
        cardSideUp: true
    }
])

// A computed array to change the 'cardSideUp' flag value for the cards the user *doesn't* pick
const cardsWithSelected = computed(() => {
    if (selectedCard.value != 'nothing') {
        if (cardsUp.value) {
            for (let card in cards.value) {
                if (selectedCard.value != cards.value[card].cardNumber) {
                    cards.value[card].cardSideUp = false
                }
            }
        }
    }
    // create a new array so that Vue recognizes the change. It's not enough to just adjust the value
    // NCB: see if there's a more efficient way of doing this? maybe with .match or something?
    let shuffledCards = cards.value
    return shuffledCards
})

// failed (so far) attempt at not having the point numbers display immediately upon render
const mounted = ref(false)
onMounted(() => setTimeout(() => mounted.value = true, 2000))

// NCB: placeholder for users & their selections
const players = ref([{ sessionId: '1', name: 'Nora Byrd', card: '5' }, { sessionId: '2', name: 'Brandon Dao', card: '5' }, { sessionId: '3', name: 'Jordan Hare', card: '8' }, { sessionId: '1', name: 'Nora Byrd', card: '5' }, { sessionId: '1', name: 'Nora Byrd', card: '5' }, { sessionId: '1', name: 'Nora Byrd', card: '5' }, { sessionId: '1', name: 'Nora Byrd', card: '5' }])

</script>

<template>
    <div class="container">
        <v-layout>
            <v-app-bar color="#0c62fb" :elevation="0">
                <v-app-bar-title class="text-white">Point Planning Poker</v-app-bar-title>
            </v-app-bar>
       
        <v-main>
            <div class="row" id="pageTop">
                <div class="col-12">
                    <h1>You picked {{ selectedCard }}!</h1>
                </div>
            </div>
            <div class="row">
                <section id="cardTable">
                    <v-table hover="true" class="rounded-xl" height="200px" fixedHeader="true">
                        <thead>
                            <tr class="font-weight-bold">
                                <th class="text-left">
                                    Name
                                </th>
                                <th class="text-left">
                                    Point Estimate
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="person in players" :key="person.sessionId">
                                <td>{{ person.name }}</td>
                                <td>{{ person.card }}</td>
                            </tr>
                        </tbody>
                    </v-table>
                </section>
            </div>
            <div class="row">
                <!-- NCB: note: this transition isn't working and is also the bane of my existence -->
                <TransitionGroup tag="Card" name="cardShuffle" appear>
                    <section id="myCards">
                        <Card @pickedCard="(cardNo) => selectedCard = cardNo" @cardSide="(side) => {
                            cardsUp = side.value
                        }" v-for="card in cardsWithSelected" :key="card.cardNumber" :pointNumber="card.cardNumber"
                            :cardSideUp="card.cardSideUp" />
                    </section>
                </TransitionGroup>
            </div>
        </v-main>
    </v-layout>
    </div>
</template>

<style scoped>
h1 {
    font-family: 'Montserrat';
    width: 100%;
}

#pageTop {
    margin-top: 3%;
}

.container {
    display: flex;
    flex-direction: column;
    align-items: center;
}

thead {
    font-family: 'Montserrat';
    font-size: 1.25em;
}

/* NCB: below seems to be getting duplicated in the compiled css - should probably be refactored */
th.text-left:deep {
    font-weight: 600 !important;
}

/* NCB: also getting deprecated message about the above use of deep, so attempted to refactor, but haven't been able to get the suggested fix to work yet (below) */
/* th:deep(.text-left) {
    font-weight: 600 !important;
} */

/* NCB: man I really just want the headers to be extra bold, is that too much to ask ?! */

tbody tr {
    font-family: 'Montserrat';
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

    @media screen and (max-width: 780px) {
        flex-wrap: wrap;
    }
}
</style>