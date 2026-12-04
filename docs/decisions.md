# Decisions

## D-1 · 2026-12-02 · The site lists the products SV Lab charges for and publishes the seller's details

**Order.** The owner, Fabric CEO window, 2026-12-02 ~11:20 UTC, verbatim: «выкатить апдейт на сайт SV Lab, туда чтобы там
все проекты, на которых Stripe подключен был, и также ... вот эти все. Короче, сайт SV Lab тоже обновить, быстренько
одной итерацией всё». Context: SV Lab (the owner's Polish sole proprietorship) is the business on three live Stripe
accounts (the owner's private home-agent report `stripe-poland-2026-12-01`, sections 1, 5 and 7), and Stripe expects the
business website to describe every product it charges for.

**Decision.**
- `src/data/billing.ts` is the one source for what SV Lab sells, with prices, checkout mode, refunds, support address and
  policy links read from each product's live pages on 2026-12-02. Listed now: Prowl and Screen2Shot.
- New pages: `/products`, `/legal` (company details), `/terms`, `/privacy`, `/refunds`. The footer links them and carries
  the seller line with address, NIP and VAT.
- This reverses commit `2ba4263` (2026-07-17, address and NIP removed from the footer). Reason: the order names company
  details as Stripe requires them, and Polish e-commerce law (ustawa o świadczeniu usług drogą elektroniczną, art. 5)
  requires a seller to publish name, address and tax number. `scripts/check-site.mjs` now requires them on `/legal` instead
  of forbidding them.

**Held, then released by D-3.** The third product on SV Lab's Stripe was named in the machine's private-name list, which
the IP gate enforces on every commit to this public repository with no confirmation. It joined `/products` once the
owner allowed the name here (D-3).

**Left out on purpose.** Products not selling yet or in test mode, apps sold only in app stores (Apple or Google is the
seller), products of the owner's other companies, and the isolated side of his business: none is sold by SV Lab through
Stripe. CheckMyData stays on the home page as an open-source project; nothing is sold.

**Compliance notes (for the owner).**
- Prowl's own terms say "operated by Prowl" and do not name SV Lab as the business behind it; Stripe may read that as a
  mismatch. Prowl's project gets a board request to name the seller.
- Prowl's refund wording repeats its own terms; the SV Lab-wide commitments on `/refunds` (unauthorised, duplicate or
  undelivered charges always refunded, within 60 days) are new and were chosen as the safe minimum.
- Prices change on the products' sites; re-read them before editing `billing.ts`.

## D-2 · 2026-12-03 · Forgejo runs the site's gate nightly, not the GitHub Pages deploy

**Trigger.** The harness probe "CI main svlab-online-web" (board request `cd867001`, 2026-12-03 22:16 UTC): main had been
red for five days and nobody noticed.

**Cause.** The Studio's Forgejo (the primary since 2026-12-02) found no `.forgejo/workflows` folder and ran
`.github/workflows/deploy.yml` on every push to main. No Forgejo runner serves the personal `ssheleg` repositories (the
two Linux runners belong to the `passioncode-ai` organisation), so each job sat queued and Forgejo cancelled it a day
later, which wrote a `failure` status on the commit: run 1 on `ee99b3e` (2026-11-30, cancelled 2026-12-01 22:34 UTC)
and run 2 on `41cc53c` (2026-12-02, cancelled 2026-12-03 11:40 UTC). Even with a runner that job could not have passed:
it publishes to GitHub Pages, which only GitHub can do.

**Decision.**
- `.forgejo/workflows/check.yml` runs the same gate as the `build` script in `package.json` (OG images, unit tests,
  `astro check`, build, `scripts/check-site.mjs`) in a `node:22-bookworm` container. While that folder exists, Forgejo
  stops reading `.github/workflows`, so the wrong run is gone.
- Nightly at 22:00 UTC (23:00 Europe/Warsaw, the operator's CI rule) and on manual dispatch. No push trigger, and no
  deploy step: production is the Cloudflare Worker bridge, deployed from the Mac Studio (`DEPLOYMENT.md`, "Bridge").
- `.github/workflows/deploy.yml` is unchanged. It stays for GitHub Pages and for leaving the bridge.

**Open, not in this repository.** The job asks for the runner label `linux-light`. Until the forge owner lets a runner
serve `ssheleg` repositories, the nightly job will queue and be cancelled like before, and main shows that as red. That
red is a true signal (no runner), not a broken site, and it needs no change here once a runner exists.

## D-3 · 2026-12-03 · PrivateClawd joins /products under a narrow name exception

**Order.** D-1's order (all products sold through SV Lab's Stripe on the site), and the owner's answer of 2026-12-02
12:59 UTC to the question whether the name may appear here, relayed by the Fabric CEO: «Да, узко: исключение только для
репозитория ssheleg/svlab-online-web и только для публичных фактов продукта (название PrivateClawd, тарифы 39/79/149 USD,
support@privateclawd.com). Общий список закрытых имён не меняется […]. Исключение
записать решением в docs/decisions.»

**Decision.**
- The IP gate's exception is one line in the owner's local public-terms file, scoped to this repository; the shared
  private-name list is unchanged, so every other repository still refuses the name.
- `src/data/billing.ts` gains a PrivateClawd card with public facts only, read from privateclawd.com on 2026-12-03:
  the three plan sizes and their prices, what the balance pays for, cancellation, the 30-day refund window, the support
  address and the pricing, terms and privacy pages. Nothing about how the product is built goes here.
- Checkout reads "direct" (SV Lab is the seller) because that is what the live product does today. When PrivateClawd's
  checkout moves to Stripe Managed Payments, the card changes to "managed" in the same week.
- Follow-up 2026-12-04: the card reads "managed". PrivateClawd's project answered on the board (thread 412c0bb1, message
  21ad0b63, 12:30 UTC) that production build bfe9f516 creates its plan, token-pack and usage-plan Checkout sessions with
  Managed Payments enabled (owner's decision D-13 of 2026-12-01 in that project). Two cases stay direct sales by SV Lab:
  off-session top-ups and a session Stripe refuses for Managed Payments; the "How payment works" section of /products
  already covers both, and PrivateClawd's /terms 7.2 describes both.

**Compliance notes (for the owner).**
- PrivateClawd's new terms and privacy policy, which name SV Lab as provider and controller under Polish law, were on its
  staging, not yet live, on 2026-12-03. Until they ship, the linked live terms still name Delaware law, so the card is best
  deployed with or after that release.
