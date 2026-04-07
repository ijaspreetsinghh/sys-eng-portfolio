# Requirements Document

## Introduction

Enhance the existing Next.js 16 developer portfolio with three interconnected upgrades:

1. **Scroll-triggered animations** — sections and cards reveal themselves as they enter the viewport using Intersection Observer, with fade-in-up, slide-in, and staggered effects. CSS-first where possible; lightweight JS only where CSS alone cannot observe scroll position.
2. **Visual UI upgrades** — canvas-based dot/particle background on the hero, enhanced glassmorphism on cards and the nav, gradient accents, and a cohesive "Apple 2026" frosted-glass aesthetic layered on top of the existing dark theme.
3. **Hardcore SEO** — structured data (JSON-LD), Open Graph, Twitter Cards, canonical URLs, per-page rich metadata, a programmatic sitemap, and a robots.txt — all server-side, zero client JS cost.

The portfolio targets search queries like "full-stack developer India", "Next.js developer", and "systems engineer" and must maintain or improve Core Web Vitals throughout.

---

## Glossary

- **Portfolio**: The Next.js 16 App Router application being enhanced.
- **ScrollReveal**: The system responsible for detecting when elements enter the viewport and triggering CSS reveal animations.
- **IntersectionObserver**: The browser API used by ScrollReveal to detect viewport entry without scroll event listeners.
- **ParticleCanvas**: The canvas-based animated dot/particle background rendered in the Hero section.
- **Glassmorphism**: A UI style combining `backdrop-filter: blur`, semi-transparent backgrounds, and subtle borders to create a frosted-glass appearance.
- **JSON-LD**: JavaScript Object Notation for Linked Data — structured data embedded as a `<script type="application/ld+json">` tag for search engine consumption.
- **OG**: Open Graph protocol metadata used by social platforms to generate link previews.
- **Metadata**: The Next.js 16 `metadata` export or `generateMetadata` function used in `layout.tsx` and `page.tsx` files.
- **Sitemap**: The `app/sitemap.ts` file that returns a `MetadataRoute.Sitemap` array, served at `/sitemap.xml`.
- **Robots**: The `app/robots.ts` file that returns a `MetadataRoute.Robots` object, served at `/robots.txt`.
- **SITE_URL**: The canonical base URL of the deployed portfolio — `https://jaspreetsingh.dev` — stored as an environment variable `NEXT_PUBLIC_SITE_URL`.
- **SOCIAL_LINKS**: The `SOCIAL_LINKS` constant exported from `lib/data.ts` containing `linkedin`, `email`, `github`, and `instagram` keys used for JSON-LD `sameAs` and nav/footer links.
- **Server Component**: A Next.js React Server Component that renders on the server with no client-side JS bundle contribution.
- **Client Component**: A Next.js component marked `"use client"` that ships JS to the browser.

---

## Requirements

### Requirement 1: Scroll-Triggered Reveal Animations

**User Story:** As a visitor, I want page sections and cards to animate into view as I scroll, so that the portfolio feels dynamic and modern without jarring full-page load animations.

#### Acceptance Criteria

1. THE ScrollReveal SHALL expose a reusable `<Reveal>` Client Component that wraps any child element and applies a CSS reveal animation when the element enters the viewport.
2. WHEN an element wrapped by `<Reveal>` enters the viewport, THE ScrollReveal SHALL add a CSS class that transitions the element from its hidden state (opacity 0, translateY 16px) to its visible state (opacity 1, translateY 0).
3. THE ScrollReveal SHALL use `IntersectionObserver` with a threshold of `0.12` to detect viewport entry, avoiding scroll event listeners.
4. WHILE an element wrapped by `<Reveal>` has not yet entered the viewport, THE ScrollReveal SHALL keep the element in its hidden initial state so it does not flash visible on load.
5. THE `<Reveal>` component SHALL accept a `delay` prop (number, milliseconds) to support staggered animations within a group, defaulting to `0`.
6. THE `<Reveal>` component SHALL accept a `direction` prop (`"up" | "left" | "right"`) controlling the initial translate offset, defaulting to `"up"`.
7. WHERE the user has enabled `prefers-reduced-motion`, THE ScrollReveal SHALL skip all translate and opacity transitions and render elements immediately visible.
8. THE ScrollReveal SHALL trigger the reveal animation only once per element (not re-hide on scroll out).
9. THE Portfolio SHALL apply `<Reveal>` wrappers to the following sections: Projects section cards (staggered, 80ms between each), Infra section cards (staggered), AI section cards (staggered), Hero status chips (staggered), and the section headings on `/projects`, `/stack`, and `/about` pages.

### Requirement 2: Canvas Particle Background

**User Story:** As a visitor, I want to see a subtle animated particle/dot field behind the hero section, so that the portfolio has a visually distinctive, modern feel.

#### Acceptance Criteria

1. THE ParticleCanvas SHALL render as a `<canvas>` element positioned absolutely behind the Hero section content, covering the full hero area.
2. THE ParticleCanvas SHALL animate a field of small dots (radius 1–1.5px, opacity 0.18–0.35) that drift slowly and independently across the canvas.
3. WHEN two dots come within 120px of each other, THE ParticleCanvas SHALL draw a connecting line between them with opacity proportional to their proximity.
4. THE ParticleCanvas SHALL use `requestAnimationFrame` for its animation loop and cancel the loop on component unmount.
5. THE ParticleCanvas SHALL resize its canvas dimensions to match the hero container on window resize using a `ResizeObserver`.
6. WHERE the user has enabled `prefers-reduced-motion`, THE ParticleCanvas SHALL render the dots as static (no animation loop).
7. THE ParticleCanvas SHALL be a Client Component and SHALL NOT block server rendering of the Hero section content.
8. THE ParticleCanvas SHALL use the existing green accent colour (`#00ff88`) for dot and line colours at low opacity.

### Requirement 3: Glassmorphism Visual Upgrades

**User Story:** As a visitor, I want cards, panels, and the nav to have a refined frosted-glass aesthetic, so that the portfolio looks visually premium and consistent with modern 2026 UI trends.

#### Acceptance Criteria

1. THE Portfolio SHALL upgrade `.project-card`, `.card`, and `.infra-item` CSS classes to include `backdrop-filter: blur(12px)`, a semi-transparent background (`rgba(17,17,17,0.72)`), and a subtle gradient border using `border-image` or a `::before` pseudo-element overlay.
2. THE Portfolio SHALL add a gradient accent line (green-to-transparent, 1px height) at the top of `.project-card` on hover, implemented in CSS.
3. THE Nav SHALL enhance its existing `backdrop-filter: blur(8px)` to `blur(16px)` and add a faint green gradient glow along its bottom border on scroll (implemented via a CSS class toggled by a Client Component scroll listener).
4. THE Portfolio SHALL add CSS custom properties `--glass-bg`, `--glass-border`, and `--glass-blur` to `:root` in `globals.css` for consistent glassmorphism values across components.
5. WHEN a `.project-card` is hovered, THE Portfolio SHALL transition the card's border to a green gradient shimmer effect within 200ms.
6. THE Portfolio SHALL add a subtle radial gradient background overlay to the Hero section (`radial-gradient` from green at ~5% opacity at center to transparent), implemented in CSS without JS.
7. IF `backdrop-filter` is not supported by the browser, THE Portfolio SHALL fall back to a fully opaque card background (`var(--card)`) using a `@supports` rule.

### Requirement 4: Per-Page Rich Metadata

**User Story:** As a developer searching for talent, I want search engines and social platforms to show rich, accurate previews of this portfolio, so that I can quickly assess the developer's profile before clicking.

#### Acceptance Criteria

1. THE Portfolio SHALL define a root `metadata` export in `app/layout.tsx` with `metadataBase`, `title.template`, `title.default`, `description`, `keywords`, `authors`, `creator`, `robots` (index + follow), `openGraph` (type: website, siteName, locale, images), and `twitter` (card: summary_large_image) fields.
2. THE Portfolio's root `metadata` SHALL set `metadataBase` to `new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'https://jaspreetsingh.dev')` so all relative URL fields resolve correctly.
3. THE Portfolio's root `metadata` SHALL include `alternates.canonical` set to `'/'` to establish the canonical home URL.
4. WHEN a page defines its own `metadata` export, THE Portfolio SHALL use `title.template` from the root layout so page titles render as `"Page Name | Jaspreet Singh"`.
5. THE `/projects` page SHALL export a `metadata` object with a page-specific `title`, `description`, `openGraph`, `twitter`, and `alternates.canonical` set to `'/projects'`.
6. THE `/stack` page SHALL export a `metadata` object with a page-specific `title`, `description`, `openGraph`, `twitter`, and `alternates.canonical` set to `'/stack'`.
7. THE `/about` page SHALL export a `metadata` object with a page-specific `title`, `description`, `openGraph`, `twitter`, and `alternates.canonical` set to `'/about'`.
8. THE `/projects/[slug]` page SHALL export a `generateMetadata` async function that reads the project from `lib/data.ts` by slug, and returns a `Metadata` object with `title`, `description` (from `p.desc`), `openGraph` (type: article, title, description, url), `twitter`, and `alternates.canonical` set to `'/projects/${slug}'`.
9. IF a slug passed to `/projects/[slug]` does not match any project in `lib/data.ts`, THE `generateMetadata` function SHALL return a metadata object with title `"Project Not Found"` and `robots: { index: false }`.
10. THE Nav and Footer SHALL read social links from `SOCIAL_LINKS` in `lib/data.ts` (GitHub: `https://github.com/ijaspreetsinghh`, LinkedIn: `https://www.linkedin.com/in/ijaspreetsinghh/`, Email: `hi@jaspreetsingh.dev`) instead of hardcoded placeholder URLs.

### Requirement 5: JSON-LD Structured Data

**User Story:** As a search engine crawler, I want structured data on each page, so that I can generate rich results (person cards, breadcrumbs, project listings) for relevant queries.

#### Acceptance Criteria

1. THE `app/layout.tsx` SHALL render a `<script type="application/ld+json">` tag containing a `Person` schema with `name`, `jobTitle`, `url`, `sameAs` (GitHub at `https://github.com/ijaspreetsinghh`, LinkedIn at `https://www.linkedin.com/in/ijaspreetsinghh/`), and `knowsAbout` (array of skills) fields.
2. THE `/projects` page SHALL render a `<script type="application/ld+json">` tag containing an `ItemList` schema where each `ListItem` references a project by name and URL.
3. THE `/projects/[slug]` page SHALL render a `<script type="application/ld+json">` tag containing a `SoftwareApplication` schema with `name`, `description`, `applicationCategory`, `author`, and `url` fields derived from the project data.
4. THE Portfolio SHALL sanitize all JSON-LD payloads by replacing `<` with `\u003c` before injecting via `dangerouslySetInnerHTML` to prevent XSS.
5. THE JSON-LD `<script>` tags SHALL be rendered in Server Components so they are present in the initial HTML response with zero client JS cost.

### Requirement 6: Sitemap and Robots

**User Story:** As a search engine crawler, I want a machine-readable sitemap and robots directive, so that I can efficiently discover and index all portfolio pages.

#### Acceptance Criteria

1. THE Portfolio SHALL include an `app/sitemap.ts` file that exports a default function returning a `MetadataRoute.Sitemap` array covering `/`, `/projects`, `/stack`, `/about`, and all `/projects/[slug]` URLs derived from `lib/data.ts`.
2. THE Sitemap SHALL set `priority: 1.0` for `/`, `priority: 0.9` for `/projects`, `priority: 0.8` for `/stack` and `/about`, and `priority: 0.7` for individual project pages.
3. THE Sitemap SHALL set `changeFrequency: 'monthly'` for all pages.
4. THE Portfolio SHALL include an `app/robots.ts` file that exports a default function returning a `MetadataRoute.Robots` object allowing all crawlers on `/` and pointing to the sitemap URL.
5. THE Robots file SHALL disallow crawling of any `/_next/` paths.

### Requirement 7: Performance Constraints

**User Story:** As a developer, I want all visual and SEO enhancements to maintain fast load times and strong Core Web Vitals, so that the portfolio ranks well and loads quickly for visitors.

#### Acceptance Criteria

1. THE ScrollReveal Client Component SHALL add no more than one `IntersectionObserver` instance per page, reusing it across all observed elements via a shared observer pattern.
2. THE ParticleCanvas SHALL be loaded with `next/dynamic` and `ssr: false` so it does not contribute to server render time or block hydration.
3. THE Portfolio SHALL implement all reveal animations using CSS `transition` properties (not JS-driven style mutations per frame) so the browser can GPU-composite them.
4. THE Portfolio SHALL NOT introduce any new third-party JS libraries for animations — all animation logic SHALL be implemented with native browser APIs (IntersectionObserver, requestAnimationFrame, CSS transitions).
5. WHILE the ParticleCanvas animation loop is running, THE ParticleCanvas SHALL target no more than 60fps by using a single `requestAnimationFrame` loop without `setInterval`.
6. THE SEO metadata, JSON-LD, sitemap, and robots enhancements SHALL be implemented entirely in Server Components and Next.js file conventions, contributing zero additional client-side JS bytes.
