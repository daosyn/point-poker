<script setup>
const props = defineProps({
    pointNumber: String
})
const emit = defineEmits(['pickedCard'])

const pickCard = () => {
    emit('pickedCard', props.pointNumber)
}
</script>
<template>
    <Transition appear >
        <button @click="pickCard" class="pokerCard">{{ props.pointNumber }} </button>
    </Transition>
</template>
<style>
.v-enter-active,
.v-leave-active {
  transition: opacity 2s ease, transform 1s ease-in-out;
  transform: translateY(0px);
}

.v-enter-from,
.v-leave-to {
  opacity: 0;
  transform: translateY(100px);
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

    /* NCB: should probably add media queries here to shrink the cards */
    /* or should...like...use bootstrap cards since they have built in responsiveness probably */
}
.pokerCard:hover {
    transform: translateY(-2.1rem);
    transition: transform 330ms ease-in-out;
}
</style>