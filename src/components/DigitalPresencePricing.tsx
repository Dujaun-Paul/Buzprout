import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import {
  DIGITAL_PRESENCE_INTRO,
  META_SUITE_SETUP,
  ONEQR_SETUP,
  ONEQR_TIERS,
} from "../data/visibilityServices";

type DigitalPresencePricingProps = {
  /** Show section header (pricing page). Omit on /1qr where PageHeader covers hero. */
  showSectionHeader?: boolean;
  /** When true, omit outer section/padding (inside PricingSection). */
  embedded?: boolean;
  /** Anchor id for pricing page */
  id?: string;
};

export default function DigitalPresencePricing({
  showSectionHeader = true,
  embedded = false,
  id = "digital-presence",
}: DigitalPresencePricingProps) {
  const content = (
    <>
        {showSectionHeader && (
          <div className="section-head max-w-3xl mb-12 md:mb-16">
            <p className="text-xs text-primary uppercase tracking-widest font-medium mb-4">
              {DIGITAL_PRESENCE_INTRO.eyebrow}
            </p>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-5">
              {DIGITAL_PRESENCE_INTRO.title}
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              {DIGITAL_PRESENCE_INTRO.description}{" "}
              <Link
                to="/1qr"
                className="text-primary hover:underline underline-offset-4"
              >
                Full 1QR overview
              </Link>
              .
            </p>
          </div>
        )}

        <div className="mb-16">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
            <div>
              <p className="text-xs text-primary uppercase tracking-widest font-medium mb-2">
                {ONEQR_SETUP.title}
              </p>
              <h3 className="text-2xl font-bold tracking-tight text-foreground">
                One-time setup
              </h3>
              <p className="text-sm text-muted-foreground mt-2 max-w-xl">{ONEQR_SETUP.outcome}</p>
            </div>
            <div className="shrink-0">
              <p className="text-lg font-semibold text-foreground">{ONEQR_SETUP.priceJmd}</p>
              <p className="text-xs text-muted-foreground">{ONEQR_SETUP.priceUsd}</p>
            </div>
          </div>

          <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 mb-8">
            {ONEQR_SETUP.includes.map((item) => (
              <li key={item} className="flex gap-2.5 text-sm text-muted-foreground">
                <Check size={14} className="text-primary shrink-0 mt-0.5" />
                {item}
              </li>
            ))}
          </ul>

          <p className="text-xs text-muted-foreground mb-4">
            One hub link = one button (label + URL). Disabled links do not count toward your cap.
          </p>

          <div className="overflow-x-auto -mx-6 px-6 md:mx-0 md:px-0">
            <table className="w-full min-w-[640px] text-sm border border-border rounded-2xl overflow-hidden bg-card">
              <thead>
                <tr className="border-b border-border bg-muted/50">
                  <th scope="col" className="text-left p-4 font-semibold text-foreground">
                    Feature
                  </th>
                  {ONEQR_TIERS.map((tier) => (
                    <th
                      key={tier.id}
                      scope="col"
                      className={`text-left p-4 font-semibold ${
                        tier.highlight ? "text-primary bg-primary/[0.06]" : "text-foreground"
                      }`}
                    >
                      {tier.name}
                      {tier.highlight && (
                        <span className="block text-xs font-normal text-muted-foreground mt-1">
                          {tier.highlightNote}
                        </span>
                      )}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                <TierFeatureRow label="Monthly (JMD)" values={ONEQR_TIERS.map((t) => t.monthlyJmd)} />
                <TierFeatureRow
                  label="Active links (max)"
                  values={ONEQR_TIERS.map((t) => t.maxActiveLinks)}
                />
                <TierFeatureRow
                  label="Hub profiles"
                  values={ONEQR_TIERS.map((t) => t.hubProfiles)}
                />
                <TierFeatureRow
                  label="Analytics retention"
                  values={ONEQR_TIERS.map((t) => t.analyticsRetention)}
                />
                <TierFeatureRow label="Support" values={ONEQR_TIERS.map((t) => t.support)} />
              </tbody>
            </table>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-primary text-primary-foreground font-semibold hover:opacity-90 text-sm"
            >
              {ONEQR_SETUP.ctaLabel} <ArrowRight size={16} />
            </Link>
            <a
              href={ONEQR_SETUP.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-md border border-border text-foreground font-semibold hover:border-primary/40 text-sm"
            >
              Try live demo
            </a>
          </div>
        </div>

        <div className="pt-12 border-t border-border">
          <div className="flex flex-col p-7 md:p-9 rounded-2xl border border-border bg-card shadow-soft max-w-3xl">
            <p className="text-xs text-primary uppercase tracking-widest font-medium mb-2">
              Social foundation
            </p>
            <h3 className="text-xl font-semibold text-foreground mb-2">{META_SUITE_SETUP.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed mb-5">
              {META_SUITE_SETUP.outcome}
            </p>
            <div className="mb-5">
              <p className="text-base font-semibold text-foreground">{META_SUITE_SETUP.priceJmd}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{META_SUITE_SETUP.priceUsd}</p>
              <p className="text-xs text-muted-foreground mt-1">{META_SUITE_SETUP.timeline}</p>
            </div>
            <ul className="space-y-2.5 mb-6">
              {META_SUITE_SETUP.includes.map((item) => (
                <li key={item} className="flex gap-2.5 text-sm text-muted-foreground">
                  <Check size={14} className="text-primary shrink-0 mt-0.5" />
                  {item}
                </li>
              ))}
            </ul>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md border border-border text-foreground font-semibold hover:border-primary/40 hover:text-primary text-sm w-fit"
            >
              {META_SUITE_SETUP.ctaLabel} <ArrowRight size={14} />
            </Link>
          </div>
        </div>
    </>
  );

  if (embedded) {
    return (
      <div id={id} className="mb-20 pt-8 border-t border-border">
        {content}
      </div>
    );
  }

  return (
    <section id={id} className={showSectionHeader ? "section-y px-6" : "section-y px-6 section-muted"}>
      <div className="max-w-7xl mx-auto">{content}</div>
    </section>
  );
}

function TierFeatureRow({ label, values }: { label: string; values: string[] }) {
  return (
    <tr>
      <th scope="row" className="text-left p-4 font-medium text-foreground bg-muted/30">
        {label}
      </th>
      {values.map((value, i) => (
        <td
          key={i}
          className={`p-4 text-muted-foreground ${
            ONEQR_TIERS[i]?.highlight ? "bg-primary/[0.03]" : ""
          }`}
        >
          {value}
        </td>
      ))}
    </tr>
  );
}
