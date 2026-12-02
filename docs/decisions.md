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

**Held.** The third product on SV Lab's Stripe is named in the machine's private-name list, which the IP gate enforces on
every commit to this public repository with no confirmation. It joins `/products` once the gate's owner allows the name
here (tracked on the Fabric board, not in this public repository).

**Left out on purpose.** Products not selling yet or in test mode, apps sold only in app stores (Apple or Google is the
seller), products of the owner's other companies, and the isolated side of his business: none is sold by SV Lab through
Stripe. CheckMyData stays on the home page as an open-source project; nothing is sold.

**Compliance notes (for the owner).**
- Prowl's own terms say "operated by Prowl" and do not name SV Lab as the business behind it; Stripe may read that as a
  mismatch. Prowl's project gets a board request to name the seller.
- Prowl's refund wording repeats its own terms; the SV Lab-wide commitments on `/refunds` (unauthorised, duplicate or
  undelivered charges always refunded, within 60 days) are new and were chosen as the safe minimum.
- Prices change on the products' sites; re-read them before editing `billing.ts`.
