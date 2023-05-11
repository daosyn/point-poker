// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [["@nuxtjs/google-fonts", { families: { Rowdies: [300] } }],
  'bootstrap-vue/nuxt'],
  vite: {
    optimizeDeps: {
      include: ["axe-core"],
    },
  },
});
