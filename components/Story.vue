<script setup>
const props = defineProps({
  header: String,
  content: String,
});
const currentStory = ref("");
const newStory = ref(true);
const addStory = () => {
  newStory.value = !newStory.value;
};
const changeStory = () => {
  newStory.value = !newStory.value;
  currentStory.value = "";
};
</script>

<template>
  <div class="col-md-8 col-sm-12 align-self-center">
    <div class="roomInfo">
      <div class="row">
        <h4><b>Room Name:</b> {{ header }}</h4>
      </div>
      <div class="row">
        <div v-if="newStory" class="storyInfo">
          <!-- NCB: figure out accessibility -->
          <div id="storyTitle">
            <v-input title="Story Title">
              <v-text-field
                id="storyTitleInput"
                v-model="currentStory"
                label="Story Title"
                @keyup.enter="addStory"
              ></v-text-field>
            </v-input>
          </div>
          <div class="storyButton">
            <v-btn rounded="xl" block @click="addStory">Submit</v-btn>
          </div>
        </div>
        <div v-else class="storyInfo extraTop">
          <!-- NCB: probably need some kind of character limit -->
          <div class="storyInput">
            <h5><b>Story: </b>{{ currentStory }}</h5>
          </div>
          <div class="storyButton">
            <v-btn rounded="xl" block @click="changeStory"
              >Enter Next Story</v-btn
            >
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.roomInfo {
  width: 100%;
  font-family: "Montserrat";
  margin-bottom: 7%;
  padding: 3% 3% 1% 3%;
  border: 5px solid transparent;
  border-image: url("../assets/images/Slalom_Color_Bar.png") 20 stretch;
  border-radius: 15px;
  mask-image: linear-gradient(#fff 0 0);
}

.storyInfo {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
}

h4 {
  border-bottom: 1px solid lightgrey;
  padding-bottom: 0.5%;
  margin-bottom: 1%;
  text-align: center;
}

#storyTitle {
  display: flex;
  flex: 0 1 auto;
  margin-right: 1%;
  width: 90%;
  height: 90%;
  padding: 2% 2% 0% 2%;
}

.extraTop {
  margin-top: 2%;
}

v-btn {
  display: flex;
  flex-wrap: wrap;
  flex: 0 1 auto;
}
</style>
