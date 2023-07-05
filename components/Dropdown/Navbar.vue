<template>
  <nav class="dropdown">
    <Dropdown title="Pick a room" :items="rooms" />
  </nav>
</template>

<script>
import Dropdown from "./Dropdown.vue";
export default {
  name: "Navbar",
  components: {
    Dropdown,
  },
  data() {
    return {
      rooms: [
        {
          title: "room1",
          link: "#",
        },
      ],
    };
  },
};
</script>

<style scoped>
.dropdown {
  position: relative;
  display: flex;
  flex-direction: column;
  width: 100%;
  bottom: 1000%;
  border: 2px solid #0c62fb;
  border-radius: 4px;
  background-color: antiquewhite;
}
</style>
