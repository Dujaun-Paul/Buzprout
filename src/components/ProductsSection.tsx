import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { PRODUCTS, PRODUCTS_INTRO } from "../data/products";

const STATUS_LABELS = {
  live: "Live",
  beta: "Beta",
  "coming-soon": "Coming soon",
} as const;

type ProductsSectionProps = {
  hideHeader?: boolean;
};

export default function ProductsSection({ hideHeader = false }: ProductsSectionProps) {
  return (
    <section id="solutions" className="section-y px-6 section-muted">
      <div className="max-w-7xl mx-auto">
        {!hideHeader && (
          <div className="section-head max-w-2xl">
          <p className="text-xs text-primary uppercase tracking-widest font-medium mb-4">
            {PRODUCTS_INTRO.eyebrow}
          </p>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-5">
            Use what we've built
            <br />
            or go custom.
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            {PRODUCTS_INTRO.description}
          </p>
        </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {PRODUCTS.map((product) => (
            <div
              key={product.name}
              className="flex flex-col p-7 rounded-2xl border border-border bg-card shadow-soft"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-foreground">{product.name}</h3>
                <span
                  className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                    product.status === "live"
                      ? "bg-primary/10 text-primary"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {STATUS_LABELS[product.status]}
                </span>
              </div>
              <p className="text-sm text-primary font-medium mb-3">{product.tagline}</p>
              <p className="text-sm text-muted-foreground leading-relaxed mb-5 flex-1">
                {product.desc}
              </p>
              <div className="flex flex-wrap gap-2 mb-5">
                {product.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-2.5 py-1 rounded-full border border-border text-muted-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              {product.path ? (
                <Link
                  to={product.path}
                  className="inline-flex items-center gap-1.5 text-sm text-primary hover:underline underline-offset-4"
                >
                  View {product.name} <ArrowUpRight size={14} />
                </Link>
              ) : product.url ? (
                <a
                  href={product.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-primary hover:underline underline-offset-4"
                >
                  View {product.name} <ArrowUpRight size={14} />
                </a>
              ) : (
                <span className="text-sm text-muted-foreground">On the roadmap</span>
              )}
            </div>
          ))}
        </div>

        <p className="mt-10 text-sm text-muted-foreground max-w-2xl">
          Nothing here fits exactly?{" "}
          <Link to="/contact" className="text-primary hover:underline underline-offset-4">
            Tell us what you need
          </Link>{" "}
          — custom websites, booking systems, and operational tools are what we do too.
        </p>
      </div>
    </section>
  );
}
