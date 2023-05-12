<script setup>
import { ref } from 'vue'
const pointNumbers = ref(['0', '1', '2', '3', '5', '8', '13', '21'])
</script>
<template>
    <div class="container">
        <div class="row">
            <h1>Pick a card!</h1>
        </div>
        <div class="row">
            <!-- NCB: note: this section is responsive but in an annoying way -->

            <section id="myCards">
                <Card v-for="pointNumber in pointNumbers" :key="pointNumber" :pointNumber="pointNumber" />
            </section>
        </div>

    </div>
</template>
<style>
h1 {
    font-family: 'Rowdies';
}

.container {
    display: flex;
    flex-direction: column;
    align-items: center;
}

#myCards {
    margin-top: 25%;
    display: flex;
    flex-direction: row;
    justify-content: center;

    @media screen and (max-width: 1144px) {
        flex-wrap: wrap;
    }
}
</style>