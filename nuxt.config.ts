// https://nuxt.com/docs/api/configuration/nuxt-config
import { fileURLToPath } from 'node:url'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  
  srcDir: 'app',
  
  ssr: false,
  
  modules: ['@unocss/nuxt'],

  vite: {
    optimizeDeps: {
      include: ['gsap', 'gsap/ScrollTrigger']
    }
  },
  
  // alias: {
  //   '~': fileURLToPath(new URL('./app', import.meta.url)),
  //   '@': fileURLToPath(new URL('./app', import.meta.url))
  // },
  
  css: [
    '@unocss/reset/tailwind.css',
    '~/assets/styles/reset.css',
    // '~/assets/styles/main.css',
    // '~/assets/styles/animations.css'
  ],
  
  typescript: {
    strict: true,
    typeCheck: false
  },
  
  build: {
    transpile: ['gsap']
  },
  
  app: {
    head: {
      title: 'GSAP + Nuxt 工程化项目',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' }
      ]
    }
  }
})

