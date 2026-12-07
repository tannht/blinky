// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  runtimeConfig: {
    public: {
      // Override with NUXT_PUBLIC_LOFI_URL (e.g. https://cdn.yourdomain.com/audio/lofi.m4a on Cloudflare R2)
      lofiUrl: '/audio/lofi.m4a',
      // Override with NUXT_PUBLIC_BOARDS_API_URL (e.g. https://api.blinky.io.vn/boards on Cloudflare R2 / Workers)
      boardsApiUrl: '/boards',
    },
  },
  routeRules: {
    '/audio/**': {
      headers: {
        'cache-control': 'public, max-age=31536000, immutable',
        'accept-ranges': 'bytes',
      },
    },
  },
  css: ['~/assets/css/main.css', '~/assets/css/lab.css', '~/assets/css/assembly.css'],
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      title: 'Blinky — Interactive maker boards in 3D',
      meta: [
        { name: 'description', content: 'Popular robotics and maker boards — in 3D you can take apart, wire up and run. Spin them on the bench, learn every part, assemble them and build circuits on the workbench.' },
        { name: 'theme-color', content: '#0e1319' },
      ],
      link: [{ rel: 'icon', href: 'data:,' }],
      script: [
        { src: 'https://www.googletagmanager.com/gtm.js?id=GTM-TLDZVT7M', async: true },
        // gtm.start/gtm.js event is what fires GTM's "All Pages" triggers
        { innerHTML: "window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});" },
      ],
    },
  },
})
