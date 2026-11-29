# Lumen — AI marketing analytics (landing site)

A production-grade marketing site for **Lumen**, a fictional AI analytics SaaS, built with **Nuxt 3**, **TypeScript** and **Tailwind CSS**. Every interaction is hand-built with CSS, Vue transitions and `IntersectionObserver`. The project has no UI kit and no animation library.

> Built as a portfolio piece for a Front End Developer role (Vue/Nuxt, SSR SEO, Tailwind, Framer-style motion, performance).

| Route | What it shows |
| --- | --- |
| `/` | Header, Hero, Logo marquee, Feature grid, Split section, Pricing, Testimonials, FAQ, CTA + form, Footer |
| `/pricing` | Pricing + FAQ + CTA, reusing the same components (pricing renders the page `<h1>` here) |
| `/blog` | Post index from `data/posts.ts` |
| `/blog/[slug]` | Dynamic post route with real 404s for unknown slugs |

---

## Stack

- **Nuxt 3.21** (SSR + route-level prerendering), **Vue 3.5**, `<script setup>` + Composition API, strict TypeScript
- **@nuxtjs/tailwindcss** with design tokens as CSS variables (dark default, light opt-in)
- **@nuxt/image** for WebP, responsive `srcset`/`sizes` and explicit dimensions
- **@nuxt/fonts** for self-hosted Inter (downloaded at build, `font-display: swap`, metric-matched fallback)
- **@nuxtjs/sitemap** for `sitemap.xml`, including the dynamic blog slugs
- **@nuxt/scripts** for `useScript`, used to load GTM only after consent
- **Nitro** server route for the form API, deployed as a Vercel Function

---

## How each requirement is implemented

### Vue / Nuxt architecture
- **Composables** (`composables/`)
  - `useScrollY`: one shared, passive, rAF-throttled scroll listener used by every caller.
  - `useReveal`: the `v-reveal` directive (registered in `plugins/reveal.ts`).
  - `useTheme`, `useConsent` / `useAnalytics`, `usePageSeo` / `useJsonLd`, `usePrefersReducedMotion`.
- **Content lives in data, not markup**: `data/site.ts` (features, plans, FAQ…) and `data/posts.ts` (blog).
- **Flat component names** (`<HeroSection>`): see `components` in `nuxt.config.ts`.

### Framer-style interactions, hand-built
| Interaction | Where | How |
| --- | --- | --- |
| Header: transparent at top, frosted after scroll | `components/AppHeader.vue` | `useScrollY()` → `scrolled` computed → toggles `backdrop-blur` + border classes |
| Hero word-by-word reveal | `components/sections/HeroSection.vue` | Each word is its own `inline-block` span with `--i`. A CSS keyframe staggers on `--i × 70ms`. It runs on the prerendered HTML before hydration. |
| Fade-up on scroll with stagger | `composables/useReveal.ts` | A single shared `IntersectionObserver`. `v-reveal="{ index: i }"` produces a delay of `i × 80ms`. `getSSRProps` renders the hidden state server-side so content does not flash. Content is hidden only under `html.js`, so it never disappears for no-JS users or crawlers. |
| Feature card lift + 3D tilt | `components/sections/FeatureCard.vue` | `pointermove` writes `--rx/--ry/--mx/--my` once per animation frame. The transform runs on the compositor and Vue never re-renders. A cursor spotlight follows the pointer. Touch and reduced motion skip the tilt. |
| Infinite logo marquee | `components/sections/LogoMarquee.vue` | Pure CSS: the list is rendered twice and the track translates by `-50%`. It pauses on hover and has an edge mask. The duplicate copy is `aria-hidden`. |
| Pricing toggle | `components/sections/PricingSection.vue` | The pill is one absolutely-positioned element that slides with `translate-x`. The price swaps through `<Transition mode="out-in">` keyed on the value (slide + blur). Screen readers get a stable `sr-only` sentence. |
| FAQ accordion | `components/sections/FaqSection.vue` | Real `<button>`s with `aria-expanded` and `aria-controls` (ids from `useId()`, so SSR and client match). Height animates with `grid-template-rows: 0fr → 1fr`, which needs no JS measuring. Collapsed panels are `inert`. |
| Page transitions | `nuxt.config.ts` → `app.pageTransition` + `assets/css/main.css` | Fade/slide/blur with `out-in` mode |
| Reduced motion | `assets/css/main.css` + `usePrefersReducedMotion` | Global `prefers-reduced-motion` override: state changes are kept and movement is removed. Reveals show immediately, the marquee stops and the tilt is disabled. |

### SSR SEO
Each item is explained in a code comment where it is implemented.
- **`useSeoMeta` on every page** through `usePageSeo()` (`composables/usePageSeo.ts`). It sets the title, description, Open Graph tags (`og:type`, `og:image` 1200×630, `og:url`…) and the Twitter `summary_large_image` card. Blog posts add `article:published_time` and `article:author`.
- **Canonical URLs** come from `runtimeConfig.public.siteUrl`. This keeps `?utm=` variants and preview hosts from splitting ranking signals.
- **Site-wide `titleTemplate`** lives in `app.vue`. A page sets `Pricing` and the browser shows `Pricing · Lumen`.
- **JSON-LD**: `Organization` on the home page and `BlogPosting` on each post (headline, dates, author, image, publisher).
- **`sitemap.xml`** comes from `@nuxtjs/sitemap`. It discovers static routes and adds blog slugs from `data/posts.ts`. **`robots.txt`** is a Nitro route (`server/routes/robots.txt.ts`) that points to the sitemap on the same origin.
- **Semantic HTML**: one `<h1>` per page (`PricingSection` takes a `headingLevel` prop), landmarks (`header`/`nav`/`main`/`footer`), a skip link, `<article>`, `<time datetime>`, a breadcrumb `<nav>`, `figure/blockquote/figcaption`.
- **Real 404s**: unknown slugs throw `createError({ statusCode: 404 })`, so search engines do not index a soft-404 page.

### Performance
- **Prerendered marketing routes** (`routeRules` → `prerender: true`) are served from Vercel's CDN with near-zero TTFB. Only `/api/**` runs as a function.
- **Lazy components**: below-the-fold sections use the `Lazy` prefix, which gives them separate JS chunks, plus `hydrate-on-visible` (Nuxt lazy hydration). The HTML is still SSR'd for SEO, but no JS runs for a section until it scrolls into view.
- **Images**: `<NuxtImg>` serves WebP with `sizes` → `srcset` and explicit `width`/`height` (CLS 0). The LCP image on posts uses `preload` + `fetchpriority="high"`. Cards below the fold use `loading="lazy"`.
- **The hero dashboard is HTML/SVG, not a screenshot**: no image bytes, sharp at any DPR, themeable.
- **Fonts**: Inter is self-hosted through `@nuxt/fonts`, so there is no third-party font request.
- **The LCP element is not faded from `opacity: 0`**: Chrome only counts an element for LCP once it is visible, so a staggered fade delays LCP. The hero paragraph slides in from a painted state (`.rise-lcp`). In a throttled trace this took LCP from about 3.0 s to about 1.7 s.
- **No flash of the wrong theme**: a ~200-byte blocking inline script sets `html.light` before first paint. This keeps theming compatible with prerendered HTML.

### Analytics / CRO
- `plugins/gtm.client.ts`: `useScript(gtm.js, { trigger: 'manual' })` registers GTM but injects nothing. It calls `.load()` only after consent is `granted`. The container ID comes from `runtimeConfig.public.gtmId`, overridable with `NUXT_PUBLIC_GTM_ID`.
- `components/CookieConsent.vue` is a client-only banner. It is fixed-position, so it causes no CLS, and the choice persists in a first-party cookie.
- **dataLayer events** go through `useAnalytics()`:
  - `cta_click` with `{ label, location }` from the header, hero, pricing, mobile menu and blog CTAs.
  - `pricing_toggle` with `{ period }`.
  - `form_submit` with `{ form, status }`.

  Events pushed before consent wait in `window.dataLayer`. Nothing is sent until GTM loads.

### Form
- `components/SubscribeForm.vue` has a labelled input, client-side validation, loading, error and success states with transitions, `aria-live` messages and a honeypot field.
- `server/api/subscribe.post.ts` is a Nitro handler. It validates again on the server and returns `422` with a message for bad input. Honeypot hits get a silent `200`.

### Theming and responsiveness
- Tailwind's class strategy is inverted: `darkMode: ['variant', '&:not(.light *)']`. Dark is the default, and the toggle adds `html.light`. Colors are RGB CSS variables (`bg-bg`, `text-muted`, `border-line/10`…), so most components never need `dark:` variants.
- Layouts are checked from **375 px to 1440 px** with no horizontal scroll. Touch targets are at least 44 px.

---

## Getting started

```bash
npm install
npm run dev            # http://localhost:3000
npm run build          # production build (prerenders /, /pricing, /blog/**)
npm run preview        # serve the production build
npm run typecheck
node scripts/generate-images.mjs   # regenerate placeholder covers / avatars / OG image
```

Environment (see `.env.example`):

```bash
NUXT_PUBLIC_SITE_URL=https://your-domain.vercel.app   # canonicals, OG, sitemap, robots
NUXT_PUBLIC_GTM_ID=GTM-XXXXXXX                        # loaded only after consent
```

## Deploying to Vercel

1. Import the repo in Vercel. The framework is detected as Nuxt, and `vercel.json` adds immutable caching for `/_nuxt/*` and security headers.
2. Set `NUXT_PUBLIC_SITE_URL` and `NUXT_PUBLIC_GTM_ID`.
3. Deploy. The prerendered pages go to the CDN and `/api/subscribe` becomes a Vercel Function. `@nuxt/image` switches to Vercel's image optimizer automatically.

---

## Lighthouse

| Category | Mobile | Desktop |
| --- | --- | --- |
| Performance | _TBD (run on the Vercel URL)_ | _TBD_ |
| Accessibility | 100 | _TBD_ |
| Best Practices | 100 | _TBD_ |
| SEO | 100 | _TBD_ |

The mobile Accessibility, Best Practices and SEO scores come from a local production build (`node .output/server/index.mjs`). A local throttled trace (Slow 4G, 4× CPU) measured **LCP ≈ 1.7 s and CLS 0**. The local server does not gzip, so measure Performance on the deployed URL.

---

## Project structure

```
app.vue                 titleTemplate, layout, client-only consent banner
nuxt.config.ts          modules, prerender rules, fonts, image, sitemap, runtimeConfig
assets/css/main.css     tokens, reveal/page-transition CSS, reduced-motion rules
components/             header, footer, form, consent, dashboard mockup
components/sections/    landing sections (lazy-loaded below the fold)
composables/            useScrollY, useReveal, useTheme, useAnalytics, usePageSeo…
data/                   site copy + blog posts
pages/                  index, pricing, blog/index, blog/[slug]
plugins/                v-reveal registration, consent-gated GTM
server/api/             subscribe.post.ts
server/routes/          robots.txt
```
