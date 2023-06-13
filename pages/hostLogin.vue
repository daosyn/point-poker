<script setup>

</script>

<template>

    <div class="row">
  <v-sheet max-width="500" class="mx-auto">
    <v-form validate-on="submit lazy" @submit.prevent="submit">
      <v-text-field
        v-model="userName"
        :rules="rules"
        label="User name"
      ></v-text-field>

      <v-btn
        :loading="loading"
        type="submit"
        block
        class="mt-2"
        text="Submit"
      ></v-btn>
    </v-form>
  </v-sheet>
</div>

</template>

<style scoped>
.mx-auto {
    margin-top: 15%;
    margin-bottom: 15%;
}
</style>