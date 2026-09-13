import { resolve } from 'path'


// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  
  modules: ['@nuxtjs/tailwindcss', '@pinia/nuxt'],
  // Use an absolute resolved path for the CSS file so Vite can load it reliably
  css: [resolve(__dirname, 'app/assets/css/main.css')],
  runtimeConfig: {
    // Private server-side secret for verifying incoming JWTs from FastAPI
    fastapiSecret: process.env.FASTAPI_SECRET || 'changeme',
    public: {
      // Default API base used by the client composable; override with env var
      apiBase: process.env.API_BASE || '/species/',
      baseURL: process.env.baseURL || 'http://127.0.0.1:8080'
    }
  },
  app:{
    pageTransition:{name:'page', mode:"in-out"}
  }
})
