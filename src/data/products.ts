export type Product = {
  name: string;
  tagline: string;
  desc: string;
  status: "live" | "beta" | "coming-soon";
  url?: string;
  /** Internal route (e.g. /1qr). Takes precedence over url when set. */
  path?: string;
  tags: string[];
};

export const PRODUCTS: Product[] = [
  {
    name: "1QR",
    tagline: "One scan, every link you need",
    desc: "Dynamic QR hub for cards, counters, and doors. Update WhatsApp, site, and social without reprinting. Setup from JMD $8,000; Starter plan $0/mo for up to 5 links.",
    status: "live",
    path: "/1qr",
    tags: ["QR", "Analytics", "Business cards"],
  },
  {
    name: "Meta Business Suite setup",
    tagline: "Facebook, Instagram, and WhatsApp wired together",
    desc: "Done-for-you Business Suite, Page, IG, and WhatsApp Business. JMD $20,000 to $25,000 one-time. See pricing for scope.",
    status: "live",
    path: "/pricing#digital-presence",
    tags: ["Meta", "WhatsApp", "Social"],
  },
  {
    name: "Yaadex",
    tagline: "Dispatch without the WhatsApp chaos",
    desc: "Last-mile dispatch for courier and delivery teams — riders, jobs, and customer updates in one dashboard. Use it as-is or we'll adapt it to your operation.",
    status: "live",
    url: "https://yaadex.com",
    tags: ["Logistics", "Dispatch", "Jamaica"],
  },
  {
    name: "Shipping management platform",
    tagline: "International shipping for your customers",
    desc: "Customer-facing portal for couriers: rates, tracking, customs documents, and account management from overseas to delivery. Part of Buzprout's logistics solutions — ready to use or customized for your brand.",
    status: "live",
    url: "https://shipping-demo.yaadex.com/",
    tags: ["Logistics", "Shipping", "Customer portal"],
  },
  {
    name: "Operational AI tools",
    tagline: "AI that handles real work, not demos",
    desc: "WhatsApp assistants, status bots, and internal copilots shaped by what businesses actually ask us to automate.",
    status: "coming-soon",
    tags: ["Automation", "AI", "Roadmap"],
  },
];

export const PRODUCTS_INTRO = {
  eyebrow: "Solutions",
  headline: "Use what we've built — or go custom.",
  description:
    "Yaadex, our shipping platform, and other tools from real client work. Business clients can adopt them as-is, or we'll tailor or build something from scratch.",
} as const;
