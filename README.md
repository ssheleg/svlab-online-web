# SV Lab — svlab.online

Personal site of **Siarhei Sheleh** — technical entrepreneur in Warsaw, Poland. **SV Lab** is the container he ships under.
The home page runs one spine: **01 About me → 02 Open source → 03 AI agent products → 04 Track record → 05 Capabilities**. It carries the open-source work (Nicegram, `sshlg-skills`), the live agent products (Prowl and PrivateClawd), a track record of the other projects shipped in 13 years (each product appears on the page once), the `/about` page, and the consulting front door at `/consulting` for AI advisory, AI transformation, and forward deployment engagements. All inquiries land at [contact@svlab.online](mailto:contact@svlab.online).

- **Stack:** [Astro 7](https://astro.build) · TypeScript · Tailwind CSS v4
- **Hosting:** GitHub Pages (static) on the apex domain `svlab.online`
- **DNS:** Cloudflare
- **Author:** Siarhei Sheleh — `contact@svlab.online`

---

## Local development

```bash
nvm use            # Node 22.23.4 or newer in the Node 22 line (see .nvmrc)
npm install
npm run dev        # http://localhost:4321
```

Other scripts:

```bash
npm test           # unit tests (node --test, no dependencies) — also the first step of `npm run build`
npm run build      # run tests, type-check, regenerate per-page OG PNGs, build to ./dist, verify the output
npm run check      # verify ./dist on its own (see scripts/check-site.mjs)
npm run preview    # preview the production build locally
```

The OG generator ([`scripts/build-og.mjs`](scripts/build-og.mjs)) is templated and emits one image per page (`og.png`, `og-about.png`, `og-consulting.png`, `og-consulting-ai-advisory.png`, `og-consulting-ai-transformation.png`, `og-consulting-forward-deployment.png`, `og-skills.png`) — add a new entry to the `pages` array to wire a new page.

## Routes

| Route                               | Purpose                                                      |
| ----------------------------------- | ------------------------------------------------------------ |
| `/`                                 | Single-page lab overview: hero, about teaser, products, track record, capabilities, contact. |
| `/about`                            | Personal page for Siarhei Sheleh — ID card, bio, disciplines, selected work, CTA. Emits a `Person` JSON-LD schema. |
| `/consulting`                       | Consulting hub: positioning, three service cards, forward-deployment callout, why-me strip, CTA. Emits a `ProfessionalService` JSON-LD schema. |
| `/consulting/ai-advisory`           | Landing page for AI advisory engagements (apply AI to a specific use case fast). Emits `Service` + `FAQPage` JSON-LD schemas. |
| `/consulting/ai-transformation`     | Landing page for AI transformation engagements (rewire processes, data, and org around AI). Emits `Service` + `FAQPage` JSON-LD schemas. |
| `/consulting/forward-deployment`    | Landing page for forward deployment engagements (embedded engineer shipping production systems inside your team and stack). Emits `Service` + `FAQPage` JSON-LD schemas. |
| `/products`                         | Every product SV Lab charges for (from `src/data/billing.ts`): what it is, prices, checkout mode, refunds, support, policy links. Emits an `OfferCatalog` schema. |
| `/legal`                            | Company details: business, legal form, registered address, NIP, VAT, email. Emits an `Organization` schema. |
| `/terms` · `/privacy` · `/refunds`  | SV Lab terms of sale, privacy and refund policy; each links the products' own pages. Decision: [docs/decisions.md](docs/decisions.md) D-1. |
| `/404`                              | Themed not-found page.                                       |

All "Book a consultation" buttons render as pre-filled `mailto:` links — no backend, deploys cleanly to GitHub Pages. Subject and body templates live in [`src/data/consulting.ts`](src/data/consulting.ts) (`service.cta`).

## Project layout

```
src/
  layouts/BaseLayout.astro      # <head>, OG, JSON-LD (Organization + one SoftwareApplication per projects.ts entry, plus per-page extraSchemas)
  pages/
    index.astro                 # home (lab overview)
    about.astro                 # /about — emits Person JSON-LD
    consulting/
      index.astro               # /consulting — hub, emits ProfessionalService JSON-LD
      ai-advisory.astro         # /consulting/ai-advisory — emits Service + FAQPage JSON-LD
      ai-transformation.astro   # /consulting/ai-transformation — emits Service + FAQPage JSON-LD
      forward-deployment.astro  # /consulting/forward-deployment — emits Service + FAQPage JSON-LD
    404.astro                   # themed not-found
  components/
    Nav.astro · Hero.astro · About.astro       # home composition
    OpenSource.astro            # Nicegram + the sshlg-skills family
    Work.astro · ProjectCard.astro  # AI agent products + "Other projects" (ledger rows with no card above)
    Capabilities.astro · Marquee.astro
    Contact.astro · Footer.astro
    AboutPage.astro             # full /about page (hero portrait + bio + disciplines + selected work + CTA)
    ConsultingLanding.astro     # reusable per-service landing (hero + outcomes + proofs + process + FAQ + CTA)
    ConsultingHubCard.astro     # service card used on the /consulting hub
    GradientMesh.astro · GridBg.astro · Logo.astro
  data/
    site.ts                     # name, email, founder, legal entity (published on /legal and in the footer)
    billing.ts                  # SOT for every product SV Lab charges for (/products, /refunds, footer)
    projects.ts                 # SOT for live SV Lab projects; `agentProducts` drives every "N agent products" figure
    track-record.ts             # SOT for career projects
    capabilities.ts             # capability tiles
    consulting.ts               # SOT for /consulting services (advisory + transformation + forward deployment): hero, outcomes, proofs, process, FAQ, CTA, meta
  styles/global.css             # Tailwind v4 @theme tokens, design system
  lib/aptabase.js               # product analytics client (self-hosted Aptabase), loaded by BaseLayout
tests/aptabase.test.mjs         # node --test unit tests for the analytics client
public/
  CNAME                         # svlab.online (required by GitHub Pages)
  favicon.svg
  og.svg                        # legacy source SVG (kept for reference; build-og.mjs templates inline)
  og.png                        # OG for /
  og-about.png                  # OG for /about
  og-consulting.png             # OG for /consulting
  og-consulting-ai-advisory.png # OG for /consulting/ai-advisory
  og-consulting-ai-transformation.png # OG for /consulting/ai-transformation
  og-consulting-forward-deployment.png # OG for /consulting/forward-deployment
  about/portrait.svg            # placeholder portrait used on /about (replace with real photo, see below)
  robots.txt
scripts/build-og.mjs            # templated SVG → per-page PNG OG generator (resvg-js)
scripts/check-site.mjs          # post-build guard: pages, copy, links, anchors, JSON-LD, h1, analytics key injected
.github/workflows/deploy.yml    # build + publish to GitHub Pages
.forgejo/workflows/check.yml    # nightly gate on the Studio's Forgejo (no deploy)
```

### Editing the About page

The full bio lives in [`src/components/AboutPage.astro`](src/components/AboutPage.astro). The home-page teaser lives in [`src/components/About.astro`](src/components/About.astro). Keep the two in sync when you change positioning copy.

The portrait is a placeholder SVG at [`public/about/portrait.svg`](public/about/portrait.svg). To swap in a real photo:

1. Drop a square JPG/PNG/WebP at `public/about/portrait.<ext>` (recommended 960×960, ≤ 200 KB).
2. Update the `<img src="/about/portrait.svg">` reference in [`src/components/AboutPage.astro`](src/components/AboutPage.astro) and the `image:` field in the `Person` JSON-LD schema in [`src/pages/about.astro`](src/pages/about.astro).
3. Remove the placeholder SVG (optional — it's harmless to leave behind).

### Editing consulting copy

All consulting page content (headlines, outcomes, proofs, process steps, FAQ, mailto subject/body, page meta) is centralized in [`src/data/consulting.ts`](src/data/consulting.ts). Edit one entry there to update both the corresponding landing page and any references on the `/consulting` hub. Each service references real `projects.ts` and `track-record.ts` slugs in `proofs.products` and `proofs.trackRecord` — make sure the slugs you list still exist.

### Adding a portfolio project

Edit `src/data/projects.ts` and append an entry:

```ts
{
  slug: "new-project",
  name: "New Project",
  domain: "newproject.com",
  url: "https://newproject.com",
  yearStart: 2026,
  yearEnd: "present",      // or a number for completed work
  status: "live",          // | "archived" | "in-development"
  category: "AI agents",
  tagline: "...",
  description: "...",
  highlights: ["...", "...", "..."],
  stack: ["TypeScript", "Postgres"],
  accent: "cyan",          // | "lime" | "violet"
}
```

The card and JSON-LD `SoftwareApplication` entry are generated automatically.

---

## Deployment

Canonical runbook: [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md).

### 1) GitHub Pages

The site is built and published by `.github/workflows/deploy.yml` on every push to `main`. The workflow uses the official [`withastro/action`](https://github.com/withastro/action) and `actions/deploy-pages`.

After the first push:

```bash
# Source = "GitHub Actions"
gh api -X POST repos/ssheleg/svlab-online-web/pages -f build_type=workflow

# Custom domain + HTTPS enforcement (run after the first deploy completes)
gh api -X PUT repos/ssheleg/svlab-online-web/pages \
  -f cname=svlab.online -F https_enforced=true
```

The `public/CNAME` file is part of the build, so GitHub Pages keeps the custom domain across deploys.

### 2) Cloudflare DNS

In the `svlab.online` zone:

| Type    | Name           | Value                                                                                       | Proxy                              |
| ------- | -------------- | ------------------------------------------------------------------------------------------- | ---------------------------------- |
| A       | `@`            | `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` (all four)       | DNS only at first, then Proxied    |
| AAAA    | `@` (optional) | `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`  | match the A records above          |
| CNAME   | `www`          | `ssheleg.github.io`                                                                         | DNS only at first, then Proxied    |

> Cloudflare also supports CNAME flattening at the apex, so a single `CNAME @ → ssheleg.github.io` works equally well in place of the four A records.

**Proxy guidance:** start with **DNS only (grey cloud)** for the apex and `www` so GitHub can issue a Let's Encrypt cert (typically <10 min). Once the GitHub Pages settings show "Your site is published at https://svlab.online" with a green padlock, switch the records back to **Proxied (orange cloud)** to get Cloudflare CDN/WAF in front.

**SSL/TLS mode:** in Cloudflare → SSL/TLS → Overview, set the encryption mode to **Full** (not "Flexible"). GitHub Pages already serves HTTPS; "Flexible" would create a redirect loop.

**Email:** the `mailto:contact@svlab.online` link relies on whatever MX records are already configured for the zone — this site does not change them.

---

## Analytics

Page views and link clicks go to the operator's self-hosted [Aptabase](https://aptabase.com) at `https://analytics.sshlg.me` (EU), app **SV Lab**. No cookies, nothing stored in the browser, no personal data. Every event carries a random per-session `iid` held in memory and an `environment` (`production` only on `svlab.online`), so the operator's growth service can count it. Details, events and the key procedure: [`docs/analytics.md`](docs/analytics.md).

- **Release only on `svlab.online`.** Any other host — `localhost`, `www.svlab.online`, a preview — sends Debug events (`isDebug: true`).
- Events: `page_view`, `contact_click` (any `mailto:` link), `outbound_click` (destination host only), `cta_click` (internal CTA buttons).

## SEO + AI search

- `<title>` and meta description tuned per page (home, about, consulting hub, advisory, transformation, forward deployment).
- OpenGraph + Twitter cards point at a **per-page** OG image (`og-about.png`, `og-consulting.png`, etc.) generated by [`scripts/build-og.mjs`](scripts/build-og.mjs) at build time.
- JSON-LD: `Organization` (layout) + one `SoftwareApplication` per portfolio entry + `Person` on `/about` + `ProfessionalService` on `/consulting` + `Service` and `FAQPage` on each consulting service page.
- `robots.txt` allows everything and points at `sitemap-index.xml` (built by `@astrojs/sitemap`).

## Design system (high level)

- Dark theme on `#070A12` with cyan / lime / violet accent gradient.
- Typography: GeistVariable (display/body) + Geist Mono (labels and code mock).
- Hero on each consulting service page uses an **inline SVG operator-console mock** — a fake terminal listing for AI advisory, a pipeline visual for AI transformation, and an embed/deploy console for forward deployment. Pure SVG, no images, GitHub-Pages-friendly.
- Process step list renders as a **connected timeline** — horizontal connector + numbered nodes on ≥1100px, vertical rail on smaller screens.
- Outcomes split numeric values (gradient text) from label values like "Vendor-free" (mono uppercase chip) so labels never break the gradient styling.
- FAQ uses a custom rotating SVG caret with a focus-visible ring and an accent tint on the open state.
- The top nav highlights the current top-level page with a gradient underline (`aria-current="page"` + CSS).
- Below 720px the email CTA in the nav swaps the long address for a compact `EMAIL →` label.

## Accessibility & motion

- Skip-to-content link.
- All animations honor `prefers-reduced-motion: reduce` (including the console-mock animations).
- Interactive elements are keyboard-reachable with visible focus rings (FAQ summaries get an explicit cyan outline).
- Every "Book a consultation" / mailto CTA carries an `aria-label` containing the email address, plus a visually-hidden `<span class="sr-only">contact@svlab.online</span>` so the address is recoverable even if the JS-based Cloudflare email obfuscation script fails to run.
- Color contrast on body copy and buttons targets WCAG AA on the dark background.

## License

The source code in this repository is proprietary to SV Lab. Brand assets, copy, and logos belong to their respective owners.

© SV Lab — Siarhei Sheleh, Poland.
