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
    async goToPage(item) {
      this.$emit("room-name", item.title);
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
  background-color: antiquewhite;
  border: solid 2px #0c62fb;
  padding-left: 27%;
  padding-right: 27%;
  border-radius: 5%;
  top: calc(100% + 18px);
  left: 50%;
  transform: translateX(-50%);
  width: max-content;
}
</style>
