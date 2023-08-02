<template>
  <nav class="dropdown">
    <Dropdown
      @room-name="sendRoomUpToModal"
      title="Join Existing Room"
      :items="rooms"
    />
  </nav>
</template>
<script>
import Dropdown from "./Dropdown.vue";
export default {
  name: "Navbar",
  props: ["testroom"],
  components: {
    Dropdown,
  },
  data() {
    return {
      rooms: this.testroom,
    };
  },
  methods: {
    sendRoomUpToModal(room_name) {
      console.log("room name in NavBar is " + room_name);
      this.$emit("room-name", room_name);
    },
  },
};
</script>
<style scoped>
.dropdown {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  bottom: 500%;
  width: 100%;
  border: 2px solid #0c62fb;
  border-radius: 4px;
  background-color: antiquewhite;
}
</style>
