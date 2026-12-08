# Decisions

## D-1 · 2026-12-02 · The site lists the products SV Lab charges for and publishes the seller's details

**Order.** The owner, 2026-12-02: update the SV Lab site in one iteration so that it lists every product sold
through Stripe. Context: SV Lab (the owner's Polish sole proprietorship) is the business behind those Stripe accounts,
and Stripe expects the business website to describe every product it charges for.

**Decision.**
- `src/data/billing.ts` is the one source for what SV Lab sells, with prices, checkout mode, refunds, support address and
  policy links read from each product's live pages on 2026-12-02. Listed now: Prowl and Screen2Shot.
- New pages: `/products`, `/legal` (company details), `/terms`, `/privacy`, `/refunds`. The footer links them and carries
  the seller line with address, NIP and VAT.
- This reverses commit `2ba4263` (2026-07-17, address and NIP removed from the footer). Reason: the order names company
  details as Stripe requires them, and Polish e-commerce law (ustawa o świadczeniu usług drogą elektroniczną, art. 5)
  requires a seller to publish name, address and tax number. `scripts/check-site.mjs` now requires them on `/legal` instead
  of forbidding them.

**Held, then released by D-3.** The third product sold through SV Lab's Stripe joined `/products` once the owner
allowed its name in this repository (D-3).

**Left out on purpose.** Products not selling yet or in test mode, apps sold only in app stores (Apple or Google is the
seller), and products of the owner's other businesses: none is sold by SV Lab through Stripe. CheckMyData stays on
the home page as an open-source project; nothing is sold.

**Compliance notes (for the owner).**
- Each product's own terms should name SV Lab as the seller, so that Stripe's review reads the same business on both
  sites; a product whose terms do not yet do so gets a follow-up from its team.
- Prowl's refund wording repeats its own terms; the SV Lab-wide commitments on `/refunds` (unauthorised, duplicate or
  undelivered charges always refunded, within 60 days) are new and were chosen as the safe minimum.
- Prices change on the products' sites; re-read them before editing `billing.ts`.

## D-2 · 2026-12-03 · Forgejo runs the site's gate nightly, not the GitHub Pages deploy

**Trigger.** A routine CI check on 2026-12-03 found main had been red for five days.

**Cause.** The primary Forgejo host found no `.forgejo/workflows` folder and ran `.github/workflows/deploy.yml` on
every push to main. No runner served this repository, so each job sat queued and was cancelled a day later, which wrote
a `failure` status on the commit (`ee99b3e` and `41cc53c`). Even with a runner that job could not have passed: it
publishes to GitHub Pages, which only GitHub can do.

**Decision.**
- `.forgejo/workflows/check.yml` runs the same gate as the `build` script in `package.json` (OG images, unit tests,
  `astro check`, build, `scripts/check-site.mjs`) in a `node:22-bookworm` container. While that folder exists, Forgejo
  stops reading `.github/workflows`, so the wrong run is gone.
- Nightly at 22:00 UTC (23:00 Europe/Warsaw) and on manual dispatch. No push trigger, and no deploy step: production
  is the Cloudflare Worker bridge (`DEPLOYMENT.md`, "Bridge").
- `.github/workflows/deploy.yml` is unchanged. It stays for GitHub Pages and for leaving the bridge.

**Open, not in this repository.** Until a runner serves this repository, the nightly job will queue and be cancelled
like before, and main shows that as red. That red is a true signal (no runner), not a broken site, and it needs no
change here once a runner exists.

## D-3 · 2026-12-03 · PrivateClawd joins /products under a narrow name exception

**Order.** D-1's order (all products sold through SV Lab's Stripe on the site), and the owner's answer of 2026-12-02
on whether the name may appear here: yes, narrowly, for this repository only and only for the product's public facts
(its name, its plan prices and its support address), recorded as a decision here.

**Decision.**
- The exception is scoped to this repository; nothing changes for any other repository.
- `src/data/billing.ts` gains a PrivateClawd card with public facts only, read from privateclawd.com on 2026-12-03:
  the three plan sizes and their prices, what the balance pays for, cancellation, the 30-day refund window, the support
  address and the pricing, terms and privacy pages. Nothing about how the product is built goes here.
- Checkout reads "direct" (SV Lab is the seller) because that is what the live product does today. When PrivateClawd's
  checkout moves to Stripe Managed Payments, the card changes to "managed" in the same week.
- Follow-up 2026-12-04: the card reads "managed". PrivateClawd's team confirmed that its production checkout creates
  its plan, token-pack and usage-plan Checkout sessions with Managed Payments enabled. Two cases stay direct sales by SV Lab:
  off-session top-ups and a session Stripe refuses for Managed Payments; the "How payment works" section of /products
  already covers both, and PrivateClawd's /terms 7.2 describes both.

**Compliance notes (for the owner).**
- Deploy the card when PrivateClawd's live terms and privacy policy name SV Lab as provider and controller, so that the
  seller on this site and on the product's own pages is the same.
