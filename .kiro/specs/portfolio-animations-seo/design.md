# Design Document — portfolio-animations-seo

## Overview

This feature adds three interconnected layers on top of the existing Next.js portfolio:

1. **Scroll-triggered reveal animations** — a reusable `<Reveal>` Client Component backed by a module-level singleton `IntersectionObserver`, applied to section cards and headings across all pages.
2. **Canvas particle background** — a `<ParticleCanvas>` Client Component lazy-loaded via `next/dynamic` that renders an animated dot field behind the Hero section using `requestAnimationFrame`.
3. **Glassmorphism visual upgrades** — CSS custom properties and upgraded card/nav styles for a frosted-glass aesthetic.
4. **SEO layer** — per-page `metadata` exports, `generateMetadata` for dynamic routes, JSON-LD structured data, `app/sitemap.ts`, and `app/robots.ts`, all server-side with zero client JS cost.

The design is constrained to native browser APIs only (no new third-party libraries), CSS transitions (not JS style mutations), and the existing `globals.css` custom-property system.

---

## Architecture

```mermaid
graph TD
  subgraph "Client Components (ship JS)"
    Nav["Nav.tsx (existing — add scroll glow)"]
    Hero["Hero.tsx (existing — add ParticleCanvas)"]
    Reveal["components/Reveal.tsx (new)"]
    ParticleCanvas["components/ParticleCanvas.tsx (new)"]
    ObserverSingleton["lib/observer.ts (module singleton)"]
  end

  subgraph "Server Components (zero client JS)"
    Layout["app/layout.tsx (metadata + Person JSON-LD)"]
    ProjectsPage["app/projects/page.tsx (metadata + ItemList JSON-LD)"]
    SlugPage["app/projects/[slug]/page.tsx (generateMetadata + SoftwareApplication JSON-LD)"]
    StackPage["app/stack/page.tsx (metadata)"]
    AboutPage["app/about/page.tsx (new — metadata + placeholder)"]
    Sitemap["app/sitemap.ts (new)"]
    Robots["app/robots.ts (new)"]
    JsonLd["lib/jsonld.ts (new — sanitize helper)"]
  end

  subgraph "Styling"
    Globals["app/globals.css (add glass vars + upgraded card classes)"]
  end

  Reveal --> ObserverSingleton
  Hero --> ParticleCanvas
  Layout --> JsonLd
  ProjectsPage --> JsonLd
  SlugPage --> JsonLd
```

**Key architectural decisions:**

- The `IntersectionObserver` singleton lives in `lib/observer.ts` as a module-level variable. Because `lib/observer.ts` is only ever imported by `Reveal.tsx` (a Client Component), it is never bundled into the server render. The singleton is created once on first `observe()` call and reused for all subsequent elements — satisfying Requirement 7.1.
- `ParticleCanvas` is imported in `Hero.tsx` via `next/dynamic({ ssr: false })` so it never blocks server rendering or hydration.
- All JSON-LD and metadata logic lives in Server Components / Next.js file conventions, contributing zero client JS bytes.

---

## Components and Interfaces

### New files

| File | Type | Purpose |
|---|---|---|
| `components/Reveal.tsx` | Client Component | Scroll-triggered reveal wrapper |
| `components/ParticleCanvas.tsx` | Client Component | Canvas particle background |
| `lib/observer.ts` | Module (client-only) | Shared IntersectionObserver singleton |
| `lib/jsonld.ts` | Module (server-safe) | JSON-LD sanitize helper + schema builders |
| `app/about/page.tsx` | Server Component | About page placeholder + metadata |
| `app/sitemap.ts` | Next.js convention | Programmatic sitemap |
| `app/robots.ts` | Next.js convention | Robots directives |

### Modified files

| File | Changes |
|---|---|
| `app/globals.css` | Add `--glass-bg`, `--glass-border`, `--glass-blur` custom properties; upgrade `.card`, `.project-card`, `.infra-item`; add `.nav-scrolled` glow class; add hero radial gradient overlay; add `@keyframes reveal-*`; add `.reveal-hidden` / `.reveal-visible` classes |
| `app/layout.tsx` | Full `metadata` export with `metadataBase`, `title.template`, OG, Twitter; Person JSON-LD script |
| `app/projects/page.tsx` | Replace stub `metadata`; add ItemList JSON-LD; wrap heading in `<Reveal>` |
| `app/projects/[slug]/page.tsx` | Expand `generateMetadata`; add SoftwareApplication JSON-LD |
| `app/stack/page.tsx` | Replace stub `metadata`; wrap heading in `<Reveal>` |
| `components/Nav.tsx` | Upgrade blur to 16px; add scroll listener toggling `.nav-scrolled`; read GitHub link from `SOCIAL_LINKS` |
| `components/Hero.tsx` | Import `ParticleCanvas` via `next/dynamic`; wrap status chips in `<Reveal>` |
| `components/Projects.tsx` | Wrap each project card in `<Reveal delay={i * 80}>` |
| `components/Infra.tsx` | Wrap infra cards and principle cards in `<Reveal>` |
| `components/AI.tsx` | Wrap AI group cards in `<Reveal>` |
| `components/Footer.tsx` | Read `connectLinks` from `SOCIAL_LINKS` in `lib/data.ts` |

---

### `components/Reveal.tsx`

```ts
interface RevealProps {
  children: React.ReactNode;
  delay?: number;          // ms, default 0
  direction?: "up" | "left" | "right";  // default "up"
  className?: string;
}
```

**Implementation approach:**

1. On mount, the component calls `observeElement(ref.current, callback)` from `lib/observer.ts`.
2. The callback sets a `visible` boolean state to `true` (one-shot — never set back to false).
3. The rendered `<div>` carries class `reveal-hidden` initially, replaced by `reveal-visible` once `visible === true`.
4. `delay` is applied as an inline `transitionDelay` style.
5. `direction` maps to the initial `transform` in the CSS class:
   - `"up"` → `translateY(16px)`
   - `"left"` → `translateX(-16px)`
   - `"right"` → `translateX(16px)`
6. A `useEffect` checks `window.matchMedia('(prefers-reduced-motion: reduce)').matches` on mount. If true, the component skips observer registration and renders children immediately visible.

### `lib/observer.ts`

```ts
type ObserverCallback = (entry: IntersectionObserverEntry) => void;

// Module-level singleton — one observer for the entire page
let observer: IntersectionObserver | null = null;
const callbacks = new WeakMap<Element, ObserverCallback>();

export function observeElement(el: Element, cb: ObserverCallback): () => void {
  if (!observer) {
    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const fn = callbacks.get(entry.target);
          if (fn) fn(entry);
        });
      },
      { threshold: 0.12 }
    );
  }
  callbacks.set(el, cb);
  observer.observe(el);
  return () => {
    observer?.unobserve(el);
    callbacks.delete(el);
  };
}
```

The `WeakMap` ensures no memory leaks when elements are removed from the DOM.

### `components/ParticleCanvas.tsx`

**State:** array of particle objects `{ x, y, vx, vy, r, opacity }`.

**Lifecycle:**
1. `useEffect` initialises N particles (≈60) with random positions and slow velocities.
2. A `ResizeObserver` on the hero container keeps `canvas.width/height` in sync.
3. The `requestAnimationFrame` loop:
   - Clears the canvas.
   - Moves each particle, bouncing off edges.
   - Draws each dot in `rgba(0,255,136, opacity)`.
   - For each pair within 120px, draws a line with `opacity = (1 - dist/120) * 0.15`.
4. On unmount, `cancelAnimationFrame` and `ResizeObserver.disconnect()` are called.
5. If `window.matchMedia('(prefers-reduced-motion: reduce)').matches`, the RAF loop is skipped — particles are drawn once as static dots.

**Canvas positioning:** `position: absolute; inset: 0; z-index: 0; pointer-events: none`. Hero content sits at `position: relative; z-index: 1`.

### `lib/jsonld.ts`

```ts
// XSS-safe serialization — replaces < with \u003c
export function safeJsonLd(obj: unknown): string {
  return JSON.stringify(obj).replace(/</g, '\\u003c');
}

export function personSchema(siteUrl: string, sameAs: string[], knowsAbout: string[]) { ... }
export function itemListSchema(siteUrl: string, projects: Project[]) { ... }
export function softwareApplicationSchema(siteUrl: string, project: Project) { ... }
```

All three schema builders return plain objects; `safeJsonLd` serializes them for `dangerouslySetInnerHTML`.

---

## Data Models

### Particle

```ts
interface Particle {
  x: number;
  y: number;
  vx: number;   // pixels per frame, range ±0.3
  vy: number;
  r: number;    // radius 1–1.5px
  opacity: number;  // 0.18–0.35
}
```

### JSON-LD schemas (runtime objects, not persisted)

**Person** (in `app/layout.tsx`):
```json
{
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Jaspreet Singh",
  "jobTitle": "Full-Stack Systems Engineer",
  "url": "https://jaspreetsingh.dev",
  "sameAs": ["https://github.com/ijaspreetsinghh", "https://www.linkedin.com/in/ijaspreetsinghh/"],
  "knowsAbout": ["React", "Next.js", "TypeScript", ...]
}
```

**ItemList** (in `app/projects/page.tsx`):
```json
{
  "@context": "https://schema.org",
  "@type": "ItemList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "...", "url": "https://jaspreetsingh.dev/projects/bookdrive" }
  ]
}
```

**SoftwareApplication** (in `app/projects/[slug]/page.tsx`):
```json
{
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "...",
  "description": "...",
  "applicationCategory": "WebApplication",
  "author": { "@type": "Person", "name": "Jaspreet Singh" },
  "url": "https://jaspreetsingh.dev/projects/bookdrive"
}
```

### CSS custom properties added to `:root`

```css
--glass-bg:     rgba(17, 17, 17, 0.72);
--glass-border: rgba(255, 255, 255, 0.06);
--glass-blur:   12px;
```

---

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system — essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: Reveal becomes visible on intersection

*For any* element wrapped in `<Reveal>`, when the shared `IntersectionObserver` fires with `isIntersecting: true`, the element's DOM node should have the `reveal-visible` class applied and should not have the `reveal-hidden` class.

**Validates: Requirements 1.2**

### Property 2: Reveal stays hidden before intersection

*For any* element wrapped in `<Reveal>` that has not yet been intersected, the element's DOM node should have the `reveal-hidden` class and should not have the `reveal-visible` class.

**Validates: Requirements 1.4**

### Property 3: Reveal is one-shot (idempotence)

*For any* `<Reveal>`-wrapped element that has already become visible, subsequently firing `isIntersecting: false` should leave the element in the `reveal-visible` state — the visible class is never removed once applied.

**Validates: Requirements 1.8**

### Property 4: Delay prop is reflected in transition-delay

*For any* numeric delay value `d` (including 0), a `<Reveal delay={d}>` element should have `transition-delay: ${d}ms` in its inline style.

**Validates: Requirements 1.5**

### Property 5: Direction prop controls initial transform

*For any* direction value in `{ "up", "left", "right" }`, the `reveal-hidden` state of a `<Reveal direction={d}>` element should apply the corresponding CSS transform (`translateY(16px)` for `"up"`, `translateX(-16px)` for `"left"`, `translateX(16px)` for `"right"`).

**Validates: Requirements 1.6**

### Property 6: Single IntersectionObserver instance

*For any* number N ≥ 1 of `<Reveal>` elements mounted on the same page, exactly one `IntersectionObserver` instance should be created (the module singleton), regardless of N.

**Validates: Requirements 7.1**

### Property 7: Particle line drawn iff distance < 120px

*For any* two particles with positions `(x1,y1)` and `(x2,y2)`, the canvas line-drawing function should be called if and only if `Math.sqrt((x2-x1)²+(y2-y1)²) < 120`.

**Validates: Requirements 2.3**

### Property 8: JSON-LD sanitization removes all `<` characters

*For any* string `s`, `safeJsonLd({ v: s })` should produce a JSON string that contains no literal `<` characters — every `<` in `s` should be replaced with `\u003c`.

**Validates: Requirements 5.4**

### Property 9: Sitemap covers all project slugs

*For any* project `p` in the `projects` array exported from `lib/data.ts`, the array returned by `sitemap()` should contain an entry whose `url` ends with `/projects/${p.id}`.

**Validates: Requirements 6.1**

### Property 10: generateMetadata returns project data for valid slugs

*For any* project `p` in `lib/data.ts`, `generateMetadata({ params: Promise.resolve({ slug: p.id }) })` should return a `Metadata` object whose `title` contains `p.name` and whose `description` equals `p.desc`.

**Validates: Requirements 4.8**

---

## Error Handling

| Scenario | Handling |
|---|---|
| `IntersectionObserver` not supported (old browser) | `lib/observer.ts` checks `typeof IntersectionObserver !== 'undefined'` before creating; falls back to immediately calling the callback so elements are visible |
| `ResizeObserver` not supported | `ParticleCanvas` wraps in `typeof ResizeObserver !== 'undefined'` guard; falls back to a `window.resize` listener |
| Project slug not found in `generateMetadata` | Returns `{ title: "Project Not Found", robots: { index: false } }` per Requirement 4.9 |
| `NEXT_PUBLIC_SITE_URL` env var missing | `metadataBase` and sitemap/robots fall back to `'https://jaspreetsingh.dev'` via `?? 'https://jaspreetsingh.dev'` |
| Canvas context unavailable (`getContext` returns null) | `ParticleCanvas` returns `null` early, rendering nothing rather than throwing |

---

## Testing Strategy

This feature spans CSS, Client Components, Server Components, and Next.js file conventions. The testing approach is split accordingly.

### Property-Based Tests (fast-check)

Use [fast-check](https://fast-check.io/) — a mature TypeScript PBT library. Each property test runs a minimum of 100 iterations.

Tag format: `// Feature: portfolio-animations-seo, Property N: <property text>`

| Property | Test file | Generator |
|---|---|---|
| P1 — Reveal visible on intersection | `__tests__/Reveal.pbt.test.tsx` | `fc.record({ delay: fc.nat(2000), direction: fc.constantFrom('up','left','right') })` |
| P2 — Reveal hidden before intersection | `__tests__/Reveal.pbt.test.tsx` | Same generator |
| P3 — Reveal one-shot | `__tests__/Reveal.pbt.test.tsx` | Same generator |
| P4 — Delay in style | `__tests__/Reveal.pbt.test.tsx` | `fc.nat(5000)` |
| P5 — Direction transform | `__tests__/Reveal.pbt.test.tsx` | `fc.constantFrom('up','left','right')` |
| P6 — Single observer | `__tests__/observer.pbt.test.ts` | `fc.integer({ min: 1, max: 50 })` (number of elements) |
| P7 — Particle line threshold | `__tests__/ParticleCanvas.pbt.test.ts` | `fc.tuple(fc.float(), fc.float(), fc.float(), fc.float())` (two positions) |
| P8 — JSON-LD sanitization | `__tests__/jsonld.pbt.test.ts` | `fc.string()` (arbitrary strings including `<`) |
| P9 — Sitemap completeness | `__tests__/sitemap.pbt.test.ts` | Derived from `projects` array (no generation needed — iterate all) |
| P10 — generateMetadata slug lookup | `__tests__/slug-metadata.pbt.test.ts` | `fc.constantFrom(...projects.map(p => p.id))` |

### Unit / Example Tests

- `IntersectionObserver` constructed with `threshold: 0.12` (Req 1.3)
- `cancelAnimationFrame` called on `ParticleCanvas` unmount (Req 2.4)
- `prefers-reduced-motion` disables RAF loop in `ParticleCanvas` (Req 2.6)
- `prefers-reduced-motion` renders `<Reveal>` immediately visible (Req 1.7)
- `generateMetadata` returns `robots: { index: false }` for unknown slug (Req 4.9)
- Root `metadata` contains `metadataBase`, `title.template`, `openGraph`, `twitter` fields (Req 4.1–4.3)

### CSS / Visual

- `@supports` fallback for `backdrop-filter` is present in `globals.css` (manual review / snapshot)
- Nav `.nav-scrolled` class adds bottom glow (manual review)
- Hero radial gradient overlay renders correctly (manual review)

### Integration

- Sitemap served at `/sitemap.xml` returns valid XML with all expected URLs (manual / e2e)
- Robots served at `/robots.txt` disallows `/_next/` (manual / e2e)
- JSON-LD `<script>` tags present in page HTML source (manual / e2e)
