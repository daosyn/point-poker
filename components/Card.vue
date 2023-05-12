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
        <button @click="pickCard" class="pokerCard">{{ props.pointNumber }}</button>
</template>
<style>
.pokerCard {
    font-family: 'Rowdies';
    padding: 8% 3% 8% 3%;
    font-size: 5em;
    min-width: 25%;
    color: #0c62fb;
    background-color: #ffffff;
    margin: 1%;
    border: thick double #002faf;  
    border-radius: 20px;
    text-align: center;

    /* NCB: should probably add media queries here to shrink the cards */
    /* or should...like...use bootstrap cards since they have built in responsiveness probably */
}
.pokerCard:hover {
    transform: translateY(-2.1rem);
    transition: transform 330ms ease-in-out;
}
</style>