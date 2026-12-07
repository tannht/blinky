// https://nuxt.com/docs/api/configuration/nuxt-config
const SEO = {
  url: 'https://blinky.io.vn/',
  title: 'Blinky — Free 3D Arduino, ESP32 & Pico Circuit Simulator in Your Browser',
  description: 'Explore 13 Arduino, ESP32, Raspberry Pi Pico and STM32 boards in 3D, wire circuits pin to pin on a virtual breadboard with live electrical checks, and practice soldering. Free, no install.',
  image: 'https://blinky.io.vn/og-image.png',
  imageAlt: 'Blinky 3D board inspector showing an Arduino Uno R3 with numbered part labels',
};
const METOOLZY = { '@type': 'Organization', '@id': 'https://metoolzy.com/#organization', name: 'Metoolzy', url: 'https://metoolzy.com/', logo: 'https://metoolzy.com/logo-mark.svg' };
const JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    METOOLZY,
    { '@type': 'WebSite', '@id': `${SEO.url}#website`, url: SEO.url, name: 'Blinky', inLanguage: 'en', publisher: { '@id': METOOLZY['@id'] } },
    {
      '@type': 'WebApplication',
      '@id': `${SEO.url}#app`,
      name: 'Blinky',
      url: SEO.url,
      description: SEO.description,
      applicationCategory: 'EducationalApplication',
      applicationSubCategory: 'Electronics circuit simulator',
      operatingSystem: 'Any (web browser with WebGL)',
      browserRequirements: 'Requires JavaScript and WebGL',
      isAccessibleForFree: true,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      image: SEO.image,
      screenshot: ['hero-inspector', 'workbench-lab', 'assembly-mode'].map((n) => `https://raw.githubusercontent.com/tannht/blinky/main/docs/screenshots/${n}.png`),
      featureList: [
        '3D inspector for 13 maker boards: Arduino Uno, Nano, Mega, ESP32, ESP32-S3, ESP32-C3, NodeMCU, Raspberry Pi Pico, Pico W, Raspberry Pi 4, STM32 Blue Pill, Black Pill, Teensy 4.0',
        'Virtual breadboard workbench with pin-to-pin wiring and 14 modules',
        'Real-time electrical rule checks (shorts, 5 V into 3.3 V GPIO, missing GND)',
        '11 guided missions and free build mode',
        'Find-the-part quiz and 3D soldering assembly practice',
        'Side-by-side board comparison',
      ],
      inLanguage: 'en',
      publisher: { '@id': METOOLZY['@id'] },
      sameAs: ['https://github.com/tannht/blinky'],
    },
  ],
};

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
      title: SEO.title,
      meta: [
        { name: 'description', content: SEO.description },
        { name: 'keywords', content: 'Arduino simulator, ESP32 simulator, 3D circuit simulator, breadboard simulator online, Raspberry Pi Pico, STM32, electronics learning, maker, robotics' },
        { name: 'robots', content: 'index, follow, max-image-preview:large' },
        { name: 'author', content: 'Metoolzy' },
        { name: 'theme-color', content: '#0e1319' },
        { property: 'og:type', content: 'website' },
        { property: 'og:site_name', content: 'Blinky' },
        { property: 'og:locale', content: 'en_US' },
        { property: 'og:url', content: SEO.url },
        { property: 'og:title', content: SEO.title },
        { property: 'og:description', content: SEO.description },
        { property: 'og:image', content: SEO.image },
        { property: 'og:image:width', content: '1024' },
        { property: 'og:image:height', content: '640' },
        { property: 'og:image:alt', content: SEO.imageAlt },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:title', content: SEO.title },
        { name: 'twitter:description', content: SEO.description },
        { name: 'twitter:image', content: SEO.image },
        { name: 'twitter:image:alt', content: SEO.imageAlt },
      ],
      link: [
        { rel: 'canonical', href: SEO.url },
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'sitemap', type: 'application/xml', href: '/sitemap.xml' },
      ],
      script: [
        { src: 'https://www.googletagmanager.com/gtm.js?id=GTM-TLDZVT7M', async: true },
        { type: 'application/ld+json', innerHTML: JSON.stringify(JSON_LD) },
        // gtm.start/gtm.js event is what fires GTM's "All Pages" triggers
        { innerHTML: "window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});" },
      ],
    },
  },
})
