<template>
  <v-layout>
    <v-container class="container">
      <!-- NCB: need to play around with the app bar positioning, definitely hacking it at the moment -->
      <v-app-bar color="#0c62fb" :elevation="0" class="d-flex justify-space-around">
        <img id="headerImage" src="../assets/images/Slalom_Logo.png" alt="Slalom Logo" />
        <!-- NCB: I want to use v-img because of all the nifty stuff it comes with but haven't yet figured out how to get it to load from assets -->
        <!-- <v-img src="~/assets/images/Slalom_Logo.png" alt="Slalom Logo"></v-img> -->
        <v-app-bar-title id="headerTitle" class="text-white">
          Planning Poker
        </v-app-bar-title>
        <v-app-bar-nav-icon></v-app-bar-nav-icon>
      </v-app-bar>
      <v-main>
        <v-container>
          <slot />
        </v-container>
      </v-main>
<<<<<<< HEAD
      </v-container>
      <v-footer class="d-flex justify-center" :app="true">
        <img
          id="footer"
          src="../assets/images/slalom_Color_Bar.png"
          alt="Slalom Color Bar"
        />
      </v-footer>
=======
    </v-container>
    <v-footer class="d-flex justify-center" :app="true">
      <img
        id="footer"
        src="../assets/images/slalom_Color_Bar.png"
        alt="Slalom Color Bar"
      />
    </v-footer>
>>>>>>> main
  </v-layout>
</template>

<style scoped>
#footer {
  position: fixed;
  width: 100%;
  bottom: 0px;
  right: 0%;
}

#headerImage {
  width: 12%;
  margin-left: 4%;
  height: 80%;
}

#headerTitle {
  text-align: center;
  font-family: SlalomSans-Black;
  font-size: 1.75em;
  line-height: unset;
  left: 39%;
  display: flex;
  margin: auto;
  position: fixed;
<<<<<<< HEAD
=======
}

#container {
  max-width: 100%;
>>>>>>> main
}

#container {
  max-width: 100%;
}


</style>
