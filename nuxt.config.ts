import { icons, uiIcons } from './app/utils/icons'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ['@nuxt/eslint', '@nuxt/ui', '@nuxtjs/i18n'],

  // @pinia/nuxt is intentionally not used: its app:rendered SSR-payload hook
  // crashes on every SSR render on this Nuxt version (nuxtApp.$pinia is
  // undefined when the hook fires, even on a page with zero store usage).
  // Our stores hold only client-side UI state that needs no SSR hydration,
  // so Pinia is installed manually via app/plugins/pinia.ts instead.
  imports: {
    dirs: ['stores']
  },

  devtools: {
    enabled: true
  },

  css: ['~/assets/css/main.css'],

  colorMode: {
    preference: 'dark',
    fallback: 'dark'
  },

  // No routeRules prerender here: this Nuxt/Nitro version's prerender
  // crawler crashes deterministically on any route (confirmed independent
  // of this project's code, reproduced on a from-scratch minimal Nuxt app
  // too) — Vercel's build would hit the same crash if a route is marked
  // prerender: true. Regular per-request SSR (this file's default) is a
  // different, working code path.

  compatibilityDate: '2026-06-30',

  // No vite.define for __VUE_PROD_DEVTOOLS__ etc. here: Vite's define does a
  // blind text substitution of that identifier everywhere in the bundle,
  // including inside server/plugins/vue-globals.ts's own property access
  // (globals.__VUE_PROD_DEVTOOLS__ becomes globals.false), breaking the
  // actual runtime fix. It also never reaches pinia's raw, externalized
  // node_modules copy anyway — see server/plugins/vue-globals.ts.

  eslint: {
    config: {
      stylistic: {
        commaDangle: 'never',
        braceStyle: '1tbs'
      }
    }
  },

  // Unlike @pinia/nuxt (see below), @nuxtjs/i18n was verified against this
  // project's exact Vercel serverless setup before adopting it: built with
  // NITRO_PRESET=vercel and smoke-tested with NODE_ENV=production per the
  // nuxt-vercel-deploy skill's recipe — 200 OK, no SSR-hook crash. locale
  // files live at repo-root `i18n/locales/*.json` (langDir resolves against
  // rootDir here, not the `app/` srcDir).
  i18n: {
    locales: [
      { code: 'pt', iso: 'pt-BR', file: 'pt.json' },
      { code: 'en', iso: 'en-US', file: 'en.json' }
    ],
    langDir: 'locales',
    defaultLocale: 'pt',
    strategy: 'no_prefix',
    // Detects the visitor's browser/Accept-Language on first visit: any
    // Portuguese variant (pt-BR, pt-PT, pt-AO, ...) matches locale "pt" via
    // prefix match against navigator.languages; anything else falls back to
    // "en". A manual pick via LanguageSwitch overwrites the cookie below and
    // takes priority on every later visit.
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: 'i18n_redirected',
      redirectOn: 'root',
      fallbackLocale: 'en'
    }
  },

  // Bundle every icon from app/utils/icons.ts. Without this they are fetched
  // from /api/_nuxt_icon during SSR, which always fails here: @nuxt/icon uses
  // `useRequestFetch().native`, undefined on Nitro's per-request $fetch. The
  // page would then log "[Icon] failed to load icon" and render without icons
  // until the client fetched them.
  icon: {
    // SVGs in app/assets/icons are available as `i-custom:<file name>`.
    customCollections: [{ prefix: 'custom', dir: './app/assets/icons' }],
    clientBundle: {
      icons: [
        ...Object.values(icons).map(({ icon }) => icon),
        ...Object.values(uiIcons)
      ]
    }
  }
})
