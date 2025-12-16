// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxtjs/tailwindcss', '@nuxt/fonts'],
  fonts: {
    families: [{ name: 'Poppins', global: true }],
  },
  runtimeConfig: {
    public: {
      apiURL: process.env.NUXT_PUBLIC_API_BASE,
    },
  },
  css: ['~/assets/css/fonts.css'],
});
