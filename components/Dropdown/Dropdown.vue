<template>
  <div class="menu-item" @click="isOpen = !isOpen">
    <a href="#">
      {{ title }}
    </a>
    <div class="sub-menu" v-if="isOpen">
      <div v-for="(item, i) in items" :key="i" class="menu-item">
        <a href="#" @click="goToPage(item.title, item.nameInput)">{{
          item.title
        }}</a>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "Dropdown",
  props: ["title", "items"],

  methods: {
    async goToPage(room, name) {
      console.log("name is " + name);
      const user = useUser();
      user.value = name;
      await navigateTo(`/play?roomName=${btoa(room)}`);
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
