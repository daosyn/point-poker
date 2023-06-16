<template>
  <v-layout>
    <div class="container">
      <!-- NCB: need to play around with the app bar positioning, definitely hacking it at the moment -->
      <v-app-bar
        color="#0c62fb"
        :elevation="0"
        class="d-flex justify-space-around"
      >
        <img
          id="headerImage"
          src="../assets/images/Slalom_Logo.png"
          alt="Slalom Logo"
        />
        <!-- NCB: I want to use v-img because of all the nifty stuff it comes with but haven't yet figured out how to get it to load from assets -->
        <!-- <v-img src="~/assets/images/Slalom_Logo.png" alt="Slalom Logo"></v-img> -->
        <v-app-bar-title id="headerTitle" class="text-white">
          Point Planning Poker
        </v-app-bar-title>

        <v-app-bar-nav-icon></v-app-bar-nav-icon>
      </v-app-bar>
      <v-main>
        <v-container>
          <slot />
        </v-container>
      </v-main>
      <v-footer class="d-flex justify-center" :app="true">
        <img
          id="footer"
          src="../assets/images/slalom_Color_Bar.png"
          alt="Slalom Color Bar"
        />
      </v-footer>
    </div>
  </v-layout>
</template>

<style scoped>
#footer {
  width: 100%;
}

#headerImage {
  width: 10%;
  margin-left: 4%;
}

#headerTitle {
  text-align: center;
  font-family: SlalomSans-Black;
  font-size: 1.75em;
  line-height: unset;
  /* NCB: below is a hack but it was not centered before and it was DRIVING ME CRAZY */
  margin-left: -10%;
}
</style>
