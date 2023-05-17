<script setup>

const props = defineProps({
    pointNumber: String
})

const chooseACard = ref(true)
const flipCards = () => {
    chooseACard.value = !chooseACard.value
}

// emit to tell play.vue what card the user picks. 
const emit = defineEmits(['pickedCard'])
// NCB: think we can call Brandon's composable here
const pickCard = () => {
    emit('pickedCard', props.pointNumber)
    flipCards()
}



// if no number picked, show back of card

</script>

<template>
        <button v-if="chooseACard" @click="pickCard" class="pokerCard">{{ props.pointNumber }} </button>
        <button v-else @click="pickCard" class="pokerCard faceDownCard">S</button>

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
    /* background-color: #ffffff; */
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
    background-image: url("../assets/multiColorPath.svg");
    background-position: center;
    background-color: #0c62fb;
    min-width: 30%;
}
#cardS {
    display: hidden;

}
.pokerCard:hover {
    transform: translateY(-2.1rem);
    transition: transform 330ms ease-in-out;
}
</style>