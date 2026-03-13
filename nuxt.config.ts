// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },
  modules: ['@nuxtjs/tailwindcss'],
  runtimeConfig: {
    adminUsername: process.env.ADMIN_USERNAME,
    adminPassword: process.env.ADMIN_PASSWORD,
  },
  future: {
    compatibilityVersion: 4,
  },
  tailwindcss: {
    config: {
      content: [
        './app/**/*.{vue,js,ts,jsx,tsx}',
        './server/**/*.{js,ts}'
      ],
      theme: {
        extend: {
          colors: {
            'vn-black': '#0a0a0a',
            'vn-red': '#cc0000',
            'vn-white': '#f5f5f5',
          },
          fontFamily: {
            'minimal': ['Inter', 'sans-serif'],
            'display': ['Playfair Display', 'serif'],
          }
        }
      }
    }
  }
})
