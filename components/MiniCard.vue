<script setup>
const props = defineProps({
  pointNumber: String,
  cardSideUp: Boolean,
  isMovable: Boolean,
  isPicked: Boolean,
});
</script>

<template>
  <div
    v-if="props.cardSideUp"
    class="pokerCard"
    :class="{ movableCard: props.isMovable, pickedCard: props.isPicked }"
  >
    {{ props.pointNumber }}
  </div>
  <div v-else class="pokerCard faceDownCard">S</div>
</template>

<style scoped>
.v-enter-active {
  transition: opacity 2s ease, transform 1s ease-in-out;
  transform: translateX(-100px);
}

.v-enter-from {
  /* opacity: 0; */
  transform: translateX(0px);
}
.pokerCard {
  font-family: "Rowdies";
  padding: 20% 2% 20% 2%;
  font-size: 3em;
  color: #0c62fb;
  margin: 1%;
  border: 10px solid transparent;
  border-image: url("../assets/images/Slalom_Color_Bar.png") 20 stretch;
  border-radius: 20px;
  text-align: center;
  display: flex;
  justify-content: center;
  align-items: center;
  mask-image: linear-gradient(#fff 0 0);
}

.faceDownCard {
  background-image: url("../assets/images/multiColorPath.svg");
  background-position: center;
  background-color: #0c62fb;
  min-width: 30%;
  color: transparent;
}
#cardS {
  display: hidden;
}

/* only move the cards if user hasn't selected one yet */
.movableCard:hover {
  transform: translateY(-2.1rem);
  transition: transform 330ms ease-in-out;
}

.pickedCard {
  background-color: #1be1f2;
  transform: translateY(-2.1rem);
}
</style>
