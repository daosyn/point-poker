// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [["@nuxtjs/google-fonts", { families: { Rowdies: [300] , Montserrat: [400]} }],
  ],
  vite: {
    optimizeDeps: {
      include: ["axe-core"],
    },
  },
  css: [
    "~/node_modules/bootstrap/dist/css/bootstrap.min.css"
  ]
});
