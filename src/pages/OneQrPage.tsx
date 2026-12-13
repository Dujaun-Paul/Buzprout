import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import PageHeader from "../components/PageHeader";
import DigitalPresencePricing from "../components/DigitalPresencePricing";
import { ONEQR_PAGE_COPY, ONEQR_SETUP } from "../data/visibilityServices";

function OneQrHubVisual() {
  return (
    <div className="relative rounded-2xl border border-border bg-card p-8 shadow-soft overflow-hidden">
      <div className="grid grid-cols-4 gap-2 opacity-40 mb-6">
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className="aspect-square rounded-md border border-dashed border-muted-foreground/30 bg-muted/50"
            aria-hidden
          />
        ))}
      </div>
      <div className="flex items-center justify-center">
        <div className="w-28 h-28 rounded-xl border-2 border-primary bg-primary/10 flex flex-col items-center justify-center shadow-card">
          <span className="text-xs font-semibold uppercase tracking-wider text-primary">1QR</span>
          <span className="text-[10px] text-muted-foreground mt-1 text-center px-2">One hub</span>
        </div>
      </div>
      <p className="text-center text-xs text-muted-foreground mt-6">
        Many print codes → one link hub you can update anytime
      </p>
    </div>
  );
}

export default function OneQrPage() {
  const { hero, problem, customerSteps, merchantSteps, merchantBody, phases } = ONEQR_PAGE_COPY;

  return (
    <>
      <PageHeader
        eyebrow={hero.eyebrow}
        title={<>{hero.title}</>}
        description={hero.description}
        cta={{ label: ONEQR_SETUP.ctaLabel, to: "/contact" }}
      />

      <section className="section-y px-6 section-muted">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-foreground">{problem.title}</h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">{problem.body}</p>
          </div>
          <OneQrHubVisual />
        </div>
      </section>

      <section className="section-y px-6">
        <div className="max-w-7xl mx-auto">
          <p className="text-xs text-primary uppercase tracking-widest font-medium mb-4">Customer</p>
          <h2 className="text-3xl font-bold tracking-tight text-foreground mb-10">Customer journey</h2>
          <ol className="grid gap-4 md:grid-cols-3">
            {customerSteps.map((step) => (
              <li
                key={step.title}
                className="rounded-2xl border border-border bg-card p-6 shadow-soft"
              >
                <h3 className="text-lg font-semibold text-primary">{step.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section-y px-6 section-muted">
        <div className="max-w-7xl mx-auto">
          <p className="text-xs text-primary uppercase tracking-widest font-medium mb-4">Merchant</p>
          <h2 className="text-3xl font-bold tracking-tight text-foreground mb-4">Merchant journey</h2>
          <p className="text-muted-foreground max-w-2xl leading-relaxed mb-10">{merchantBody}</p>
          <div className="grid gap-8 lg:grid-cols-2">
            <OneQrHubVisual />
            <ul className="grid content-center gap-3">
              {merchantSteps.map((step) => (
                <li
                  key={step}
                  className="rounded-lg border border-border bg-background px-4 py-3 text-sm font-medium text-foreground"
                >
                  {step}
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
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
              className="inline-flex items-center gap-2 px-6 py-3 rounded-md border border-border font-semibold text-sm hover:border-primary/40"
            >
              Try live demo
            </a>
            <Link
              to="/pricing#digital-presence"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-md text-sm text-primary hover:underline underline-offset-4"
            >
              See pricing on packages page
            </Link>
          </div>
        </div>
      </section>

      <section className="section-y px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold tracking-tight text-foreground mb-8">What ships when</h2>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-primary/25 bg-primary/[0.04] p-6">
              <p className="text-xs uppercase tracking-wider text-primary font-medium">
                {phases.now.label}
              </p>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-muted-foreground">
                {phases.now.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-border bg-card p-6">
              <p className="text-xs uppercase tracking-wider text-muted-foreground font-medium">
                {phases.next.label}
              </p>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-muted-foreground">
                {phases.next.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
          <p className="mt-6 text-sm text-muted-foreground">{phases.footnote}</p>
        </div>
      </section>

      <DigitalPresencePricing showSectionHeader={false} id="1qr-pricing" />
    </>
  );
}