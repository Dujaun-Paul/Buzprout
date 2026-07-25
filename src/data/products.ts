export type Product = {
  name: string;
  tagline: string;
  desc: string;
  status: "live" | "beta" | "coming-soon";
  url?: string;
  tags: string[];
};

export const PRODUCTS: Product[] = [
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
