// Commercial terms: keep in sync with docs/clients/crosslet-chambers/1QR-billing-tiers.md
// and internal-pricing-appendix.md (Meta setup).

export type OneQrTierId = "starter" | "professional" | "firm";

export type OneQrTierRow = {
  id: OneQrTierId;
  name: string;
  monthlyJmd: string;
  hubProfiles: string;
  dynamicQrCodes: string;
  maxActiveLinks: string;
  analyticsRetention: string;
  analytics: string;
  assistedLinkChangesPerYear: string;
  support: string;
  /** Highlight on pricing / 1QR page */
  highlight?: boolean;
  highlightNote?: string;
};

export const ONEQR_SETUP = {
  title: "1QR setup",
  priceJmd: "JMD $8,000 to $15,000",
  priceUsd: "~USD $50 to $95",
  timeline: "Typically 3 to 7 business days",
  outcome:
    "One dynamic QR on your card, counter, or door. Mobile link hub, print-ready artwork, and a test scan before anything goes to press.",
  includes: [
    "Mobile link hub configured to your plan link cap",
    "Print-ready QR and coordination with your card or sign printer",
    "Test scan before print",
    "Starter plan ($0/mo) for most business-card and handshake deals",
  ],
  ctaLabel: "Get 1QR setup",
  demoUrl: "https://nyamm.food/q/demo",
} as const;

export const ONEQR_TIERS: OneQrTierRow[] = [
  {
    id: "starter",
    name: "Starter",
    monthlyJmd: "$0",
    hubProfiles: "1",
    dynamicQrCodes: "1",
    maxActiveLinks: "5",
    analyticsRetention: "30 days",
    analytics: "Scans, clicks, per link",
    assistedLinkChangesPerYear: "2",
    support: "Email, 5 business days",
    highlight: true,
    highlightNote: "Default after setup for most card and counter deals",
  },
  {
    id: "professional",
    name: "Professional",
    monthlyJmd: "$5,000",
    hubProfiles: "1",
    dynamicQrCodes: "1",
    maxActiveLinks: "12",
    analyticsRetention: "12 months",
    analytics: "Weekly summary, device breakdown",
    assistedLinkChangesPerYear: "4",
    support: "Email + WhatsApp, 48h",
  },
  {
    id: "firm",
    name: "Firm",
    monthlyJmd: "$10,000",
    hubProfiles: "3",
    dynamicQrCodes: "3",
    maxActiveLinks: "20 per hub",
    analyticsRetention: "12 months, combined view",
    analytics: "CSV export, quarterly note",
    assistedLinkChangesPerYear: "Unlimited minor",
    support: "Priority, same business day (broken links)",
  },
];

export const META_SUITE_SETUP = {
  title: "Meta Business Suite setup",
  priceJmd: "JMD $20,000 to $25,000",
  priceUsd: "~USD $125 to $160",
  timeline: "Typically 1 to 2 weeks",
  outcome:
    "Facebook Page, Instagram, and WhatsApp Business connected under one Suite so your team can reply and post without logging into five apps.",
  includes: [
    "Meta Business Suite, Business Manager, and asset permissions",
    "Facebook Page and Instagram profile wired together",
    "WhatsApp Business connected for customer messaging",
    "Basic profile polish and handoff notes for your team",
    "Firm quote after a short discovery call",
  ],
  ctaLabel: "Talk about Meta setup",
} as const;

export const ONEQR_PAGE_COPY = {
  hero: {
    eyebrow: "1QR",
    title: "One scan connects everything.",
    description:
      "Replace a counter or wallet full of QR codes with one dynamic hub. Customers scan once on mobile web. You update links without reprinting. Set up and supported by Buzprout.",
  },
  problem: {
    title: "Too many codes. No clear picture.",
    body: "Menus, payments, reviews, WhatsApp, and social links each get their own QR. Customers guess which to scan. On a business card, a dead link is expensive. You cannot tell what brought someone to you when everything stays offline.",
  },
  customerSteps: [
    { title: "Scan", body: "One code on a card, counter, or door. Mobile web, no app install." },
    {
      title: "Discover",
      body: "Optional question about how they heard about you. They can skip anytime.",
    },
    {
      title: "Connect",
      body: "Tap WhatsApp, website, email, booking, or any link you configure.",
    },
  ],
  merchantSteps: ["Register", "Configure links", "Generate QR", "Deploy", "Measure"],
  merchantBody:
    "We configure your hub, generate your QR once, and help you deploy on print or signage. Read scan and click counts in your dashboard. Change destinations later without a reprint.",
  phases: {
    now: {
      label: "Available now",
      items: [
        "One QR hub and ordered service links",
        "Scan and service-click analytics",
        "QR export for print",
      ],
    },
    next: {
      label: "Rolling out",
      items: [
        "Optional “what brought you here” prompt",
        "Creator pick list and referral codes",
        "Self-reported source reports (not verified revenue)",
      ],
    },
    footnote:
      "Payment, review, and ordering destinations are links you set. We only claim integrations when they are live for your account.",
  },
} as const;

export const DIGITAL_PRESENCE_INTRO = {
  eyebrow: "Digital presence",
  title: "1QR and Meta foundation",
  description:
    "Turn print and social into one tracked path. Prices in JMD; firm quotes after a free call for scope and bundles.",
} as const;