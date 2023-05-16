<script setup>
import { ref } from 'vue'

const pointNumbers = ref(['1', '2', '3', '5', '8', '13'])
const selectedCard = ref('nothing yet!')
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
                        <tr>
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
            <!-- NCB: note: this section is responsive but in an annoying way -->
            
            <section id="myCards">
              <TransitionGroup appear name="cardShuffle" appear-class="cardShuffle-enter-from" appear-active-class="cardShuffle-enter-to">
                <Card @pickedCard="(cardNo) => selectedCard = cardNo" v-for="pointNumber in pointNumbers" :key="pointNumber"
                    :pointNumber="pointNumber" />
                </TransitionGroup>
            </section>
       
        </div>

    </div>
</template>
<style>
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

th {
    font-weight: 600;
}

tbody {
    font-family: 'Montserrat';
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