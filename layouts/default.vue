<template>
    <v-layout>
        <div class="container">
            <v-app-bar color="#0c62fb" :elevation="0">
                <v-app-bar-title class="text-white">Point Planning Poker</v-app-bar-title>
            </v-app-bar>
            <v-main>
                <slot />
            </v-main>
            <v-footer class="d-flex justify-center">
                <img src="../assets/images/slalom_Color_Bar.png" alt="Slalom Color Bar"/>
            </v-footer>
        </div>
    </v-layout>
</template>

<style>
img {
    width: 100%;
}
</style>