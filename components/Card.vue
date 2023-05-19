<script setup>

const props = defineProps({
    pointNumber: String,
    cardSideUp: Boolean
})

// has a card been selected?
const cardSelected = ref(false)
// what is the current card? 
const chosenCard = ref(null)

const flipCards = () => {
    // card has been selected, so we emit the flag to let play.vue know that a card has been picked
    cardSelected.value = !cardSelected.value
    emit('cardSide', cardSelected)
}

// emit to tell play.vue what card the user picks. 
const emit = defineEmits(['pickedCard', 'cardSide'])
// NCB: think we can call Brandon's composable here
const pickCard = () => {
    emit('pickedCard', props.pointNumber)
    chosenCard.value = props.pointNumber
    flipCards()
}


</script>

<template>
        <button v-if="props.cardSideUp" @click="pickCard" class="pokerCard moveableCard">{{ props.pointNumber }}</button>
        <!-- NCB: need to disable the faceDownCard button so it's not confusing for accessibility purposes -->
        <button v-else class="pokerCard faceDownCard">S</button>

</template>

<style>

.v-enter-active {
  transition: opacity 2s ease, transform 1s ease-in-out;
  transform: translateX(-100px);
}

.v-enter-from {
  /* opacity: 0; */
  transform: translateX(0px);
}
.pokerCard {
    font-family: 'Rowdies';
    padding: 8% 3% 8% 3%;
    font-size: 5em;
    min-width: 30%;
    color: #0c62fb;
    margin: 1%;
    border: thick double #002faf;  
    border-radius: 20px;
    text-align: center;
    display: flex;
    justify-content: center;
}

.pokerCard::before {
    background-image: url("../assets/multiColorPath.svg");
    opacity: .25;
    background-size: cover;
    background-position: center;
}

.faceDownCard {
    background-image: url("../assets/images/multiColorPath.svg");
    background-position: center;
    background-color: #0c62fb;
    min-width: 30%;
}
#cardS {
    display: hidden;

}

/* only move the cards if user hasn't selected one yet */
.moveableCard:hover {
    transform: translateY(-2.1rem);
    transition: transform 330ms ease-in-out;
}
</style>