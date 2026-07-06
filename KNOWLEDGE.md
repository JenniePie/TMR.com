# The Modern Ritualist — Project Knowledge Base

A working reference for anyone (human or AI) contributing to this site. Keep it accurate as the project evolves.

---

## 1. About the project

The Modern Ritualist (TMR) is the parent brand behind **Wysp**, a modern smoke-cleansing device. This site is the editorial home for TMR — the philosophy, the ten-year ecosystem roadmap, and the newsletter that keeps the audience close to what's coming next. It is intentionally not a storefront; Wysp commerce lives at [wysp.shop](https://wysp.shop).

Primary goals of the site:

- Establish TMR's category (Modern Sanctuary) and tone.
- Funnel curious visitors to either the manifesto, the ecosystem, or Wysp.
- Capture email subscribers for unhurried correspondence.

---

## 2. Brand & voice

### Positioning
**Modern Sanctuary.** We don't fix the individual — we shape the environment. Sanctuary belongs in everyday life, not as a retreat from it.

### Core concepts
- **Modern Sanctuary** — sanctuary as an environmental affordance, not a personal task.
- **Ritual Technology** — designed objects that reduce the friction between a person and the conditions for presence.
- **The three pillars** — every object must do all three:
  1. **Atmosphere** — shape the feeling of a room with intention.
  2. **Pause** — open a doorway into presence with no dogma.
  3. **Repeatability** — make sanctuary easy to return to, every day.

### Voice & tone
- Editorial, restrained, unhurried. Closer to a long-form magazine than a marketing site.
- Lowercase-leaning UI labels (e.g. "Read the manifesto", "The ecosystem →"). Sentence-case body.
- No exclamation marks. No hype words ("amazing", "revolutionary", "game-changing").
- Short sentences carry weight. Use them.
- Em-dashes and en-dashes welcome. Oxford comma standard.

Sample phrasings (lift the cadence, not the exact words):
> "Sanctuary belongs in everyday life."
> "Atmosphere, intentionally shaped."
> "One unhurried note when there's something worth saying."

### Naming rules
- Always "**The Modern Ritualist**" in user-facing copy. "TMR" is an internal mark only.
- "**Wysp**" — capitalized W, lowercase rest. Never "WYSP" or "wysp".
- "**Modern Sanctuary**" and "**Ritual Technology**" — title case, treated as proper nouns.

---

## 3. Design system

### Color tokens
Defined in `src/styles.css`, referenced semantically everywhere. Never hardcode colors (`text-white`, `bg-[#...]`) — always use the token.

| Token | Value (oklch) | Role |
|---|---|---|
| `--obsidian` | `0.135 0.004 270` | Page background, deepest surface. True near-black with a cool cast. |
| `--surface` | `0.175 0.005 270` | Elevated obsidian — cards, popovers, header, inputs. |
| `--ivory` | `0.915 0.035 85` | Warm cream — body text, headings, primary buttons, logo wordmark. |
| `--bronze` | `0.82 0.055 82` | Champagne accent — focus, eyebrows, hover, hero glow, selection. Use sparingly. |

Semantic aliases (`--background`, `--foreground`, `--primary`, `--accent`, …) all resolve to the four brand tokens above. A `.light` class inverts the palette for light-mode previews; the site is dark by default.

Live reference: `/tokens` route.

### Typography
- **Display:** `Cormorant Garamond` (serif) — h1/h2/h3 and anything with `font-display`.
- **Sans:** `Inter Tight` — body, UI, eyebrows.
- Loaded via Google Fonts `<link>` in `src/routes/__root.tsx` (not via CSS `@import` — Tailwind v4 + Lightning CSS strips remote imports).

### Utilities
- `.eyebrow` — uppercase, tracked-out caption above headings; bronze-tinted.
- `.hairline` — 1px horizontal divider using the border token.
- `.prose-editorial` — long-form body copy, max 64ch, soft ivory.

### Layout rhythm
- Section padding: `py-32` desktop, smaller on mobile.
- Content max-width: `max-w-7xl` for full layouts, `max-w-3xl`–`max-w-4xl` for editorial reading.
- Horizontal padding: `px-6 md:px-10`.

### Logo
- Asset: `src/assets/tmr-logo.png.asset.json` → bronze TMR monogram on obsidian.
- Use only on obsidian / surface backgrounds. Do not recolor or place on bronze.
- Minimum clear space ≈ one logo height on all sides.
- In header: 28px square. In hero: 80–96px square.

---

## 4. Site map & routes

| Path | File | Purpose |
|---|---|---|
| `/` | `src/routes/index.tsx` | Home — hero, manifesto excerpt, pillars, Wysp teaser, newsletter, closing image. |
| `/philosophy` | `src/routes/philosophy.tsx` | The full manifesto and reframe from wellness → Modern Sanctuary. |
| `/ecosystem` | `src/routes/ecosystem.tsx` | Wysp + the ten-year roadmap (Phases I–V). |
| `/contact` | `src/routes/contact.tsx` | Correspondence page. |
| `/unsubscribe` | `src/routes/unsubscribe.tsx` | Newsletter opt-out. |
| `/tokens` | `src/routes/tokens.tsx` | Internal design reference for color tokens (light/dark preview). |

Layout shell: every page renders `<SiteHeader />` + content + `<SiteFooter />`. The HTML shell and global head live in `src/routes/__root.tsx`.

External links:
- **Discover Wysp** → `https://wysp.shop` (opens in new tab, on home + relevant CTAs).
- Footer socials: Instagram `@the.modern.ritualist`, Facebook `themodernritualist`.

---

## 5. Tech stack

- **Framework:** TanStack Start v1 (React 19) — file-based routing in `src/routes/`.
- **Build:** Vite 7 with the TanStack Router Vite plugin. Do **not** edit `src/routeTree.gen.ts` — it's auto-generated.
- **Styling:** Tailwind v4 via `src/styles.css` (`@import "tailwindcss"`). All tokens are CSS custom properties exposed through `@theme inline`.
- **UI primitives:** shadcn/ui in `src/components/ui/` (Radix + variants). Site-specific components live in `src/components/site/`.
- **Server logic:** `createServerFn` from `@tanstack/react-start`. Example: `src/lib/newsletter.functions.ts`. No Supabase Edge Functions for app-internal logic.
- **Data:** TanStack Query is wired in `__root.tsx`; use the loader + `useSuspenseQuery` pattern when fetching.
- **Backend:** Lovable Cloud (Supabase under the hood). Client at `src/integrations/supabase/client.ts` — never edit auto-generated integration files.

### File conventions
- New routes → drop a file in `src/routes/`, the plugin handles registration.
- Reusable site components → `src/components/site/`.
- Pure UI primitives → `src/components/ui/`.
- Server functions → `*.functions.ts` co-located in `src/lib/` or next to consuming route.

---

## 6. Backend & features

### Newsletter
- Component: `src/components/site/NewsletterForm.tsx`.
- Server function: `subscribe` in `src/lib/newsletter.functions.ts`.
- Each placement passes a `source` prop so signups can be attributed: `home`, `philosophy`, `ecosystem`, `contact`, `footer`.
- Variants: `stacked` (default), `inline` (footer), `compact`. Optional `withName` adds a name field.
- States: `idle` → `loading` → `new` | `already` | `error`, with inline status text (no toasts).

### Unsubscribe
- Public route `/unsubscribe`. Honors the link in any sent email.

### Auth
- No user-facing auth on the public site today. If added later, follow the project rules: roles in a separate `user_roles` table with a `has_role` security-definer function — never store roles on profiles.

### SEO
- Every route owns its own `head()` with unique `title`, `description`, `og:title`, `og:description`, `og:url`, and a canonical link.
- Root `head()` in `__root.tsx` sets `og:site_name`, `twitter:card`, theme color, and Organization JSON-LD.
- Add `og:image` only at leaf routes when a meaningful image exists (root-level images would override every leaf).

---

## 7. Conventions for future work

**Do:**
- Add new content sections as separate route files with their own meta — not hash anchors on the home page.
- Reuse `SectionEyebrow`, `prose-editorial`, and the existing rhythm (`max-w-7xl`, `py-32`).
- Keep copy in the editorial register: short, considered, lowercase UI labels, no exclamation.
- Use semantic color tokens. If a color is missing, add a token — don't inline a hex.

**Don't:**
- Don't introduce purple/indigo gradients, glassmorphism, or generic SaaS aesthetics.
- Don't add default AI fonts (Inter alone, Poppins). Stay on the Cormorant + Inter Tight pairing.
- Don't put protected server functions in a public route loader (SSR will 401 during prerender).
- Don't edit `routeTree.gen.ts`, `src/integrations/supabase/*` auto-files, or `.env`.

**When in doubt:** match the home page. It's the canonical reference for layout, typography, and tone.
