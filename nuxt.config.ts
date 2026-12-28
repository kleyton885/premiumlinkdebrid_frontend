// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-12-21',
  devtools: { enabled: true },

  modules: ['@nuxt/fonts', 'vuetify-nuxt-module', '@nuxt/eslint'],

  runtimeConfig: {
    // WordPress backend that hosts the /wp-json/api/* endpoints.
    backendUrl: process.env.NUXT_BACKEND_URL || 'https://www.premiumlinkdebrid.xyz',
    public: {
      siteName: 'PremiumLinkDebrid',
      // Canonical public origin used for canonical links and sitemap.xml
      siteUrl: process.env.NUXT_PUBLIC_SITE_URL || 'https://www.premiumlinkdebrid.xyz',
      // Seedbox download servers live at <srv>.<downloadDomain>
      downloadDomain: process.env.NUXT_DOWNLOAD_DOMAIN || 'premiumlinkdebrid.xyz',
    },
  },

  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      title: 'PremiumLinkDebrid — Premium Link Generator',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#1565C0' },
        {
          name: 'description',
          content: 'Generate premium download links from supported file hosters. Free, no account required.',
        },
      ],
      link: [
        { rel: 'stylesheet', href: '/layers.css' },
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico', sizes: 'any' },
        { rel: 'icon', type: 'image/png', sizes: '48x48', href: '/favicon-48x48.png' },
        { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32x32.png' },
        { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/favicon-16x16.png' },
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
        { rel: 'manifest', href: '/site.webmanifest' },
      ],
    },
  },

  routeRules: {
    '/dl/**': {
      ssr: false,
      headers: { 'X-Robots-Tag': 'noindex, nofollow' },
    },
    '/redirect/**': {
      ssr: false,
      headers: { 'X-Robots-Tag': 'noindex, nofollow' },
    },
  },

  vuetify: {
    moduleOptions: {
      prefixComposables: ['useLayout'],
      styles: { configFile: 'assets/styles/settings.scss' },
    },
    vuetifyOptions: {
      theme: {
        defaultTheme: 'dark', // default 'system' requires `ssr: false` to avoid hydration warnings
      },
    },
  },

  eslint: {
    config: {
      import: {
        package: 'eslint-plugin-import-lite',
      },
    },
  },
})
