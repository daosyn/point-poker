// https://nuxt.com/docs/api/configuration/nuxt-config
import vuetify from "vite-plugin-vuetify";
export default defineNuxtConfig({
  // app: {
  //   head: {
  //     link: [
  //       { rel: 'icon', type: 'image/ico', href: './assets/images/favicon.ico'}
  //     ]
  //   }
  // },
  modules: [
    [
      "@nuxtjs/google-fonts",
      { families: { Rowdies: [300], Montserrat: [400, 500, 600] } },
    ],
    async (options, nuxt) => {
      nuxt.hooks.hook("vite:extendConfig", (config) => {
        config.plugins?.push(vuetify());
      });
    },
    // './modules/socket.io.ts',
  ],
  vite: {
    optimizeDeps: {
      include: ["axe-core"],
    },
    define: {
      "process.env.DEBUG": false,
    },
  },
  css: [
    "~/node_modules/bootstrap/dist/css/bootstrap.min.css",
    "vuetify/lib/styles/main.sass",
  ],
  build: {
    transpile: ["vuetify"],
  },
});
