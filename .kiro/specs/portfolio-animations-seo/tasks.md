# Implementation Plan: portfolio-animations-seo

## Overview

Implement scroll-triggered reveal animations, a canvas particle background, glassmorphism visual upgrades, and a full SEO layer (per-page metadata, JSON-LD, sitemap, robots) on top of the existing Next.js portfolio. All animation logic uses native browser APIs only; all SEO work is server-side with zero client JS cost.

## Tasks

- [ ] 1. CSS foundation — glassmorphism variables and upgraded card styles
  - Add `--glass-bg`, `--glass-border`, `--glass-blur` custom properties to `:root` in `app/globals.css`
  - Upgrade `.card`, `.project-card`, `.infra-item` with `backdrop-filter: blur(var(--glass-blur))`, `background: var(--glass-bg)`, and subtle gradient border via `::before` pseudo-element
  - Add `.project-card:hover` green gradient accent line at top (1px, CSS only, 200ms transition)
  - Add `.nav-scrolled` class with `backdrop-filter: blur(16px)` and faint green bottom-border glow
  - Add hero radial gradient overlay rule targeting `.hero-section` (radial-gradient, green ~5% opacity, CSS only)
  - Add `@keyframes reveal-up`, `reveal-left`, `reveal-right` and `.reveal-hidden` / `.reveal-visible` utility classes
  - Add `@supports (backdrop-filter: blur(1px))` guard; fallback to `background: var(--card)` for unsupported browsers
  - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5, 3.6, 3.7, 1.2_

- [ ] 2. Implement the IntersectionObserver singleton (`lib/observer.ts`)
  - Create `lib/observer.ts` with a module-level `observer` variable and a `WeakMap<Element, ObserverCallback>` for callbacks
  - Export `observeElement(el, cb)` that lazily creates the singleton with `threshold: 0.12`, registers the callback, calls `observer.observe(el)`, and returns an unobserve cleanup function
  - Add `typeof IntersectionObserver !== 'undefined'` guard; if unsupported, immediately invoke the callback so elements are visible
  - _Requirements: 1.3, 7.1_

  - [ ]* 2.1 Write property test for single IntersectionObserver instance (P6)
    - **Property 6: Single IntersectionObserver instance**
    - For N elements (1–50) mounted and observed, assert exactly one `IntersectionObserver` constructor call
    - **Validates: Requirements 7.1**

- [ ] 3. Implement `<Reveal>` Client Component (`components/Reveal.tsx`)
  - Create `components/Reveal.tsx` as a `"use client"` component accepting `children`, `delay?: number`, `direction?: "up" | "left" | "right"`, `className?: string`
  - On mount, check `window.matchMedia('(prefers-reduced-motion: reduce)').matches`; if true, render children immediately visible without registering the observer
  - Otherwise call `observeElement(ref.current, callback)` from `lib/observer.ts`; callback sets `visible` state to `true` (one-shot, never reset to false)
  - Render a `<div>` with class `reveal-hidden` initially, swapped to `reveal-visible` once visible; apply `transitionDelay: ${delay}ms` as inline style
  - Map `direction` to the correct initial CSS transform class (`translateY(16px)` for `"up"`, `translateX(-16px)` for `"left"`, `translateX(16px)` for `"right"`)
  - Return the cleanup function from `observeElement` in the `useEffect` return
  - _Requirements: 1.1, 1.2, 1.4, 1.5, 1.6, 1.7, 1.8_

  - [ ]* 3.1 Write property tests for Reveal (P1–P5)
    - **Property 1: Reveal becomes visible on intersection** — after observer fires `isIntersecting: true`, element has `reveal-visible` and not `reveal-hidden`
    - **Property 2: Reveal stays hidden before intersection** — before any intersection, element has `reveal-hidden` and not `reveal-visible`
    - **Property 3: Reveal is one-shot** — firing `isIntersecting: false` after visible leaves element in `reveal-visible` state
    - **Property 4: Delay prop reflected in transition-delay** — for any `delay` value `d`, inline style contains `transition-delay: ${d}ms`
    - **Property 5: Direction prop controls initial transform** — for each direction value, correct CSS transform is applied in hidden state
    - Generator: `fc.record({ delay: fc.nat(2000), direction: fc.constantFrom('up','left','right') })`
    - **Validates: Requirements 1.2, 1.4, 1.8, 1.5, 1.6**

- [ ] 4. Implement `<ParticleCanvas>` Client Component (`components/ParticleCanvas.tsx`)
  - Create `components/ParticleCanvas.tsx` as a `"use client"` component
  - Initialise ~60 particles with random positions, velocities (±0.3 px/frame), radius 1–1.5px, opacity 0.18–0.35
  - Set up a `ResizeObserver` on the hero container ref to keep `canvas.width/height` in sync; fall back to `window.resize` listener if `ResizeObserver` is unsupported
  - In the `requestAnimationFrame` loop: clear canvas, move each particle (bounce off edges), draw each dot in `rgba(0,255,136, opacity)`, draw connecting lines between pairs within 120px with `opacity = (1 - dist/120) * 0.15`
  - Check `prefers-reduced-motion` on mount; if true, draw particles once as static dots and skip the RAF loop
  - Cancel RAF and disconnect `ResizeObserver` on unmount; return `null` early if `canvas.getContext('2d')` returns null
  - Position canvas `absolute; inset: 0; z-index: 0; pointer-events: none`
  - _Requirements: 2.1, 2.2, 2.3, 2.4, 2.5, 2.6, 2.7, 2.8, 7.5_

  - [ ]* 4.1 Write property test for particle line threshold (P7)
    - **Property 7: Particle line drawn iff distance < 120px**
    - For arbitrary pairs of `(x1,y1)` and `(x2,y2)`, assert line-drawing is called iff `Math.sqrt((x2-x1)²+(y2-y1)²) < 120`
    - Generator: `fc.tuple(fc.float({min:0,max:800}), fc.float({min:0,max:600}), fc.float({min:0,max:800}), fc.float({min:0,max:600}))`
    - **Validates: Requirements 2.3**

- [ ] 5. Checkpoint — wire observer and Reveal, verify reduced-motion
  - Ensure all tests pass, ask the user if questions arise.

- [ ] 6. Apply `<Reveal>` wrappers to existing components
  - `components/Hero.tsx`: import `ParticleCanvas` via `next/dynamic({ ssr: false })`; render it inside `.hero-section` at `z-index: 0`; add `position: relative` and `z-index: 1` to hero content wrapper; wrap each status chip in `<Reveal delay={i * 80}>`
  - `components/Projects.tsx`: wrap each project card `<a>` in `<Reveal delay={i * 80}>` (map index `i` from `projects.slice(0,3).map`)
  - `components/Infra.tsx`: wrap each `.infra-item` div in `<Reveal delay={i * 80}>`; wrap each `.card` principle card in `<Reveal delay={i * 80}>`
  - `components/AI.tsx`: wrap each `.card` group card in `<Reveal delay={i * 80}>`
  - _Requirements: 1.9_

- [ ] 7. Upgrade `components/Nav.tsx`
  - Change `backdropFilter` from `blur(8px)` to `blur(16px)`
  - Add a `useEffect` scroll listener that toggles the `.nav-scrolled` CSS class on the `<header>` element when `window.scrollY > 10`; remove listener on unmount
  - Replace the hardcoded `https://github.com` href in the `links` array with `SOCIAL_LINKS.github` imported from `lib/data.ts`
  - _Requirements: 3.3, 4.10_

- [ ] 8. Update `components/Footer.tsx`
  - Replace the hardcoded `connectLinks` array with values derived from `SOCIAL_LINKS` imported from `lib/data.ts` (GitHub, LinkedIn, Email with `mailto:` prefix)
  - _Requirements: 4.10_

- [ ] 9. Implement `lib/jsonld.ts`
  - Create `lib/jsonld.ts` with `safeJsonLd(obj)` that calls `JSON.stringify(obj).replace(/</g, '\\u003c')`
  - Implement `personSchema(siteUrl, sameAs, knowsAbout)` returning the `Person` schema object
  - Implement `itemListSchema(siteUrl, projects)` returning the `ItemList` schema object with `ListItem` entries
  - Implement `softwareApplicationSchema(siteUrl, project)` returning the `SoftwareApplication` schema object
  - _Requirements: 5.1, 5.2, 5.3, 5.4, 5.5_

  - [ ]* 9.1 Write property test for JSON-LD sanitization (P8)
    - **Property 8: JSON-LD sanitization removes all `<` characters**
    - For any arbitrary string `s`, `safeJsonLd({ v: s })` must contain no literal `<` characters
    - Generator: `fc.string()` (including strings with `<`, `</script>`, etc.)
    - **Validates: Requirements 5.4**

- [ ] 10. Upgrade `app/layout.tsx` — root metadata and Person JSON-LD
  - Replace the existing stub `metadata` export with a full `Metadata` object: `metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'https://jaspreetsingh.dev')`, `title.template: '%s | Jaspreet Singh'`, `title.default`, `description`, `keywords`, `authors`, `creator`, `robots: { index: true, follow: true }`, `openGraph` (type: website, siteName, locale, images), `twitter` (card: summary_large_image), `alternates.canonical: '/'`
  - Add a `<script type="application/ld+json">` tag in the `<body>` using `safeJsonLd(personSchema(...))` via `dangerouslySetInnerHTML`, with `sameAs` from `SOCIAL_LINKS` and `knowsAbout` from the skills array in `lib/data.ts`
  - _Requirements: 4.1, 4.2, 4.3, 4.4, 5.1, 5.5_

- [ ] 11. Upgrade `app/projects/page.tsx` — full metadata and ItemList JSON-LD
  - Replace the stub `metadata` export with a full object: `title: 'Projects'`, `description`, `openGraph`, `twitter`, `alternates.canonical: '/projects'`
  - Add a `<script type="application/ld+json">` tag with `safeJsonLd(itemListSchema(siteUrl, projects))`
  - Wrap the `<h1>All Projects</h1>` in `<Reveal>`
  - _Requirements: 4.5, 5.2, 5.5, 1.9_

- [ ] 12. Upgrade `app/projects/[slug]/page.tsx` — generateMetadata and SoftwareApplication JSON-LD
  - Expand `generateMetadata` to return: `title: project.name`, `description: project.desc`, `openGraph` (type: article, title, description, url), `twitter`, `alternates.canonical: '/projects/${slug}'`; for unknown slug return `{ title: 'Project Not Found', robots: { index: false } }`
  - Add a `<script type="application/ld+json">` tag with `safeJsonLd(softwareApplicationSchema(siteUrl, project))` inside the `<article>` (only when project is found)
  - _Requirements: 4.8, 4.9, 5.3, 5.5_

  - [ ]* 12.1 Write property test for generateMetadata slug lookup (P10)
    - **Property 10: generateMetadata returns project data for valid slugs**
    - For any valid `p.id` from `lib/data.ts`, assert returned metadata `title` contains `p.name` and `description` equals `p.desc`
    - Generator: `fc.constantFrom(...projects.map(p => p.id))`
    - **Validates: Requirements 4.8**

- [ ] 13. Upgrade `app/stack/page.tsx` — full metadata
  - Replace the stub `metadata` export with: `title: 'Stack'`, `description`, `openGraph`, `twitter`, `alternates.canonical: '/stack'`
  - Wrap the `<h1>` in `<Reveal>`
  - _Requirements: 4.6, 1.9_

- [ ] 14. Create `app/about/page.tsx`
  - Create a Server Component with a `metadata` export: `title: 'About'`, `description`, `openGraph`, `twitter`, `alternates.canonical: '/about'`
  - Render a minimal placeholder page (Nav + page-wrap content + Footer) with the heading wrapped in `<Reveal>`
  - _Requirements: 4.7, 1.9_

- [ ] 15. Create `app/sitemap.ts` and `app/robots.ts`
  - Create `app/sitemap.ts` exporting a default function returning `MetadataRoute.Sitemap` with entries for `/` (priority 1.0), `/projects` (0.9), `/stack` (0.8), `/about` (0.8), and all `/projects/[slug]` URLs from `lib/data.ts` (priority 0.7); all with `changeFrequency: 'monthly'`
  - Create `app/robots.ts` exporting a default function returning `MetadataRoute.Robots` allowing all crawlers on `/`, disallowing `/_next/`, and pointing `sitemap` to the full sitemap URL
  - Use `process.env.NEXT_PUBLIC_SITE_URL ?? 'https://jaspreetsingh.dev'` as the base URL in both files
  - _Requirements: 6.1, 6.2, 6.3, 6.4, 6.5_

  - [ ]* 15.1 Write property test for sitemap completeness (P9)
    - **Property 9: Sitemap covers all project slugs**
    - For every project `p` in `lib/data.ts`, assert the sitemap array contains an entry whose `url` ends with `/projects/${p.id}`
    - No generator needed — iterate the full `projects` array
    - **Validates: Requirements 6.1**

- [ ] 16. Final checkpoint — ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.

## Notes

- Tasks marked with `*` are optional and can be skipped for faster MVP
- Each task references specific requirements for traceability
- Checkpoints ensure incremental validation
- Property tests use fast-check; each runs a minimum of 100 iterations
- Unit tests and property tests are complementary — both should pass
