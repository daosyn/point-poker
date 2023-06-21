<script setup>
const props = defineProps({
  room: String,
});

const storyTitle = useStoryTitle();
const enterStory = useEnterStory();

const addStory = () => {
  enterStory.value = false;
  // send the new story name & the story display flag (used in v-if below) to the room via connect.ts/sociket.io.ts
  sendStory(props.room, storyTitle.value);
  sendEnterStory(props.room, enterStory.value);
};
</script>

<template>
  <div class="col-md-10 col-sm-12 align-self-center">
    <div class="roomInfo">
      <div class="row">
        <h4><b>Room Name:</b> {{ room }}</h4>
      </div>
      <div class="row">
        <div v-if="enterStory" class="storyInfo">
          <!-- NCB: figure out accessibility -->
          <div id="storyTitle">
            <v-input title="Story Title">
              <v-text-field
                id="storyTitleInput"
                v-model="storyTitle"
                label="Story Title"
                @keyup.enter="addStory"
              ></v-text-field>
            </v-input>
          </div>
          <div class="storyButton">
            <v-btn block @click="addStory">Submit</v-btn>
          </div>
        </div>
        <div v-else class="storyInfo extraPadding">
          <div class="storyInput">
            <h5><b>Story: </b>{{ storyTitle }}</h5>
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
  margin-bottom: 3%;
  padding: 2% 3% 0% 3%;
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

h5 {
  margin-bottom: 2%;
}

#storyTitle {
  display: flex;
  flex: 0 1 auto;
  margin-right: 1%;
  width: 90%;
  height: 90%;
  padding: 2% 2% 0% 2%;
}

.extraPadding {
  padding-bottom: 1%;
}

v-btn {
  display: flex;
  flex-wrap: wrap;
  flex: 0 1 auto;
}
</style>
