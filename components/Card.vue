<script setup>

const props = defineProps({
    pointNumber: String
})

// emit to tell play.vue what card the user picks. 
const emit = defineEmits(['pickedCard'])
// NCB: think we can call Brandon's composable here
const pickCard = () => {
    emit('pickedCard', props.pointNumber)
}

</script>

<template>

        <button @click="pickCard" class="pokerCard">{{ props.pointNumber }} </button>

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
    background-color: #ffffff;
    margin: 1%;
    border: thick double #002faf;  
    border-radius: 20px;
    text-align: center;
    display: flex;
    justify-content: center;
}
.pokerCard:hover {
    transform: translateY(-2.1rem);
    transition: transform 330ms ease-in-out;
}
</style>