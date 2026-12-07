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
      // Google OAuth Web client ID for "Save to Drive" (NUXT_PUBLIC_GOOGLE_CLIENT_ID, baked in at generate time). Empty = buttons hidden.
      googleClientId: '337096079654-3b189pq4a9j12jaebfmql9psd8h4l5to.apps.googleusercontent.com',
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
  nitro: { prerender: { routes: ['/', '/vi/', '/privacy/', '/terms/', '/vi/privacy/', '/vi/terms/'] } },
  css: ['~/assets/css/main.css', '~/assets/css/lab.css', '~/assets/css/assembly.css'],
  app: {
    head: {
      // Locale-dependent tags (title, description, canonical, hreflang, og:locale, JSON-LD) are set per page in BlinkyApp.vue.
      meta: [
        { name: 'robots', content: 'index, follow, max-image-preview:large' },
        { name: 'author', content: 'Metoolzy' },
        { name: 'theme-color', content: '#0e1319' },
        { property: 'og:type', content: 'website' },
        { property: 'og:site_name', content: 'Blinky' },
        { property: 'og:image', content: 'https://blinky.io.vn/og-image.png' },
        { property: 'og:image:width', content: '1024' },
        { property: 'og:image:height', content: '640' },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:image', content: 'https://blinky.io.vn/og-image.png' },
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32.png' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
        { rel: 'sitemap', type: 'application/xml', href: '/sitemap.xml' },
      ],
      script: [
        { src: 'https://www.googletagmanager.com/gtm.js?id=GTM-TLDZVT7M', async: true },
        // gtm.start/gtm.js event is what fires GTM's "All Pages" triggers
        { innerHTML: "window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});" },
      ],
    },
  },
})
