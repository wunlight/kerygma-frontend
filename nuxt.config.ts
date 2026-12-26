import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  css: ["~/assets/css/main.css"],
  devtools: { enabled: false },
  modules: ["@pinia/nuxt"],
  vite: {
    plugins: [tailwindcss()],
  },
  devServer: {
    host: "0.0.0.0",
    port: 3000,
  },
});
