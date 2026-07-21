export default defineNuxtConfig({
  devtools: { enabled: false },

  experimental: {
    appManifest: false,
  },

  nitro: {
    preset: 'vercel',
  },

  routeRules: {
    '/**': { ssr: false },
  },

  app: {
    head: {
      title: 'GSK-1 — Комплексные поставки для промышленности и строительства',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'GSK-1 — надёжный партнёр в сфере комплексных поставок оборудования, материалов и инженерных решений для промышленности и строительства.' },
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/logo.jpg' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap' },
      ],
    },
  },

  css: ['~/assets/css/main.css'],

  modules: ['@nuxtjs/i18n'],

  i18n: {
    restructureDir: false,
    locales: [
      { code: 'ru', name: 'Русский' },
      { code: 'en', name: 'English' },
      { code: 'uz', name: "O'zbekcha" },
      { code: 'zh', name: '中文' },
    ],
    defaultLocale: 'ru',
    lazy: false,
    strategy: 'prefix_except_default',
    bundle: {
      optimizeTranslationDirective: false,
    },
    vueI18n: './i18n.config.ts',
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: 'i18n_redirected',
      redirectOn: 'root',
    },
  },

  runtimeConfig: {
    emailTo: process.env.EMAIL_TO || 'info@gsk1.com',
    emailFrom: process.env.EMAIL_FROM || 'noreply@gsk1.com',
    smtpHost: process.env.SMTP_HOST || '',
    smtpPort: process.env.SMTP_PORT || '587',
    smtpUser: process.env.SMTP_USER || '',
    smtpPass: process.env.SMTP_PASS || '',
    adminPassword: process.env.ADMIN_PASSWORD || 'gsk1admin2024',
    public: {
      siteUrl: process.env.SITE_URL || 'https://gsk1.com',
    },
  },

  compatibilityDate: '2024-11-01',
})
