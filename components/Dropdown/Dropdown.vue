<template>
  <div class="menu-item" @click="isOpen = !isOpen">
    <a href="#">
      {{ title }}
    </a>
    <div class="sub-menu" v-if="isOpen">
      <div v-for="(item, i) in items" :key="i" class="menu-item">
        <a href="#" @click="goToPage(item)">{{ item.title }}</a>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "Dropdown",
  props: ["title", "items"],

  methods: {
    //method that will connect the user to a room
    //TO DO: figure out how to connect user to room either in here
    //or back in the Modal
    goToPage(item) {
      console.log("going to " + item.title + " room!");
    },
  },

  data() {
    return {
      isOpen: false,
    };
  },
};
</script>

<style>
nav .menu-item .sub-menu {
  position: absolute;
  background-color: aqua;
  top: calc(100% + 18px);
  left: 50%;
  transform: translateX(-50%);
  width: max-content;
}
</style>
