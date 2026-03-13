// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },
  modules: ['@nuxtjs/tailwindcss'],
  app: {
    head: {
      link: [
        { rel: 'icon', type: 'image/webp', href: '/favicon.webp' }
      ]
    }
  },
  runtimeConfig: {
    adminUsername: process.env.ADMIN_USERNAME,
    adminPassword: process.env.ADMIN_PASSWORD,
    tursoUrl: process.env.TURSO_DB_URL,
    tursoToken: process.env.TURSO_DB_TOKEN,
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
