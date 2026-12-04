// Every product SV Lab charges for, as Stripe's business-website review reads it:
// what is sold, at what price, through which checkout, and where its support,
// terms, privacy and refund pages live. One source for /products, /refunds and
// the footer.
//
// Sources (re-read before changing a price or a route):
// - Stripe accounts and checkout mode: home-agent report stripe-poland-2026-12-01
//   (docs/reports/2026-12-01-stripe-poland/README.md, sections 1, 5 and 7).
// - Prices and policies: each product's live pages, read 2026-12-02
//   (prowl.chat/api/plans and its credit packs, screen2shot.com/pricing/,
//   /refunds/, /seller/); PrivateClawd's read 2026-12-03 (privateclawd.com/pricing,
//   /terms sections 7.6 and 7.7). PrivateClawd joined on the owner's exception
//   for this repository (docs/decisions.md D-3).
// Products in development, sold only in app stores (Apple or Google are then the
// seller), or sold by another company are deliberately absent.

export type Checkout =
  /** Stripe Managed Payments: Link, Stripe's reseller, is the merchant of record. */
  | "managed"
  /** Stripe, SV Lab is the seller. */
  | "direct";

export type SoldProduct = {
  slug: string;
  name: string;
  url: string;
  domain: string;
  what: string;
  /** One line per price point, as the product's own pricing page states it. */
  prices: string[];
  checkout: Checkout;
  /** What the product's own pages say about cancelling and refunds. */
  refunds: string;
  support: string;
  pages: {
    pricing: string;
    terms: string;
    privacy: string;
    refunds?: string;
  };
};

export const soldProducts: SoldProduct[] = [
  {
    slug: "prowl",
    name: "Prowl",
    url: "https://prowl.chat",
    domain: "prowl.chat",
    what:
      "Market data for AI agents: one MCP endpoint with 444 tools for search, ads, SEO, app stores, reviews, social, trends and finance, paid per call from a USD wallet.",
    prices: [
      "Wallet top-ups: 10, 50 or 200 USD, one-time",
      "Exploit plan: 60 USD a month, 66 USD of credit",
      "Blackops plan: 120 USD a month, 132 USD of credit",
      "Syndicate plan: 240 USD a month, 264 USD of credit",
    ],
    checkout: "managed",
    refunds:
      "Cancel a plan at any time; access continues until the end of the billing period. Refund requests are reviewed one by one.",
    support: "support@prowl.chat",
    pages: {
      pricing: "https://prowl.chat/#v3a-pricing",
      terms: "https://prowl.chat/terms/",
      privacy: "https://prowl.chat/privacy/",
    },
  },
  {
    slug: "screen2shot",
    name: "Screen2Shot",
    url: "https://screen2shot.com",
    domain: "screen2shot.com",
    what:
      "Screenshots and screen recordings for Mac: capture, mark up, copy and record. Free to start, with a PRO upgrade.",
    prices: [
      "PRO Monthly: 5.99 USD a month",
      "PRO Lifetime: 79.99 USD once",
      "Mac App Store purchases are sold by Apple at Apple's prices",
    ],
    checkout: "managed",
    refunds:
      "Full refund within 30 days of a website purchase, no questions asked. App Store purchases are refunded through Apple.",
    support: "support@screen2shot.com",
    pages: {
      pricing: "https://screen2shot.com/pricing/",
      terms: "https://screen2shot.com/terms/",
      privacy: "https://screen2shot.com/privacy/",
      refunds: "https://screen2shot.com/refunds/",
    },
  },
  {
    slug: "privateclawd",
    name: "PrivateClawd",
    url: "https://privateclawd.com",
    domain: "privateclawd.com",
    what:
      "A private cloud for AI assistants: each assistant runs all day on its own computer in the cloud, with OpenClaw, Hermes Agent, Claude Code or Codex, and a spending ceiling you set.",
    prices: [
      "10 GB computer: 39 USD a month, 5 USD of AI credit included",
      "25 GB computer: 79 USD a month, 15 USD of AI credit included",
      "50 GB computer: 149 USD a month, 30 USD of AI credit included",
      "Balance top-ups pay for AI beyond the plan's credit and for extra disk (10 GB for 5 USD a month)",
    ],
    // Managed since PrivateClawd's production build bfe9f516 (2026-12-04): its
    // Checkout sessions ask for Stripe Managed Payments (board thread 412c0bb1,
    // message 21ad0b63). Off-session top-ups, and a session Stripe refuses for
    // Managed Payments, stay direct sales by SV Lab; /products explains both.
    checkout: "managed",
    refunds:
      "Cancel a plan at any time; it stays active until the end of the paid period, then stops renewing. Refund requests go to support within 30 days of the payment.",
    support: "support@privateclawd.com",
    pages: {
      pricing: "https://privateclawd.com/pricing",
      terms: "https://privateclawd.com/terms",
      privacy: "https://privateclawd.com/privacy",
    },
  },
];

export const checkoutLabel: Record<Checkout, string> = {
  managed: "Stripe Managed Payments (Link is the merchant of record)",
  direct: "Stripe (SV Lab is the seller)",
};
