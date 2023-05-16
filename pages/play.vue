<script setup>

const selectedCard = ref('nothing yet!')
const pointNumbers = ref(['1', '2', '3', '5', '8', '13'])

// failed (so far) attempt at not having the point numbers display immediately upon render
const mounted = ref(false)
onMounted(() => setTimeout(() => mounted.value = true, 2000))
const shuffleCards = computed(() => {
    return pointNumbers.value
})

// placeholder for users & their selections
const players = ref([{ sessionId: '1', name: 'Nora Byrd', card: '5' }, { sessionId: '2', name: 'Brandon Dao', card: '5' }, { sessionId: '3', name: 'Jordan Hare', card: '8' }])

</script>

<template>

    <div class="container">
        <div class="row">
            <section id="cardTable">
                <h1>You picked {{ selectedCard }}!</h1>
                <v-table hover="true" class="rounded-xl">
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
                    <Card @pickedCard="(cardNo) => selectedCard = cardNo" v-for="pointNumber in shuffleCards"
                        :key="pointNumber" :pointNumber="pointNumber" />
                </section>
            </TransitionGroup>
        </div>

    </div>

</template>

<style scoped>

h1 {
    font-family: 'Montserrat';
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