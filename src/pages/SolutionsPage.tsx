import PageHeader from "../components/PageHeader";
import ProductsSection from "../components/ProductsSection";
import ProcessSection from "../components/ProcessSection";

export default function SolutionsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Solutions"
        title={<>Ready-made tools from real operations</>}
        description="1QR, Meta Business Suite setup, Yaadex, our shipping platform, and other systems from real client work. Use as-is, customize, or build from scratch."
        cta={{ label: "Talk about your setup", to: "/contact" }}
      />
      <ProductsSection hideHeader />
      <ProcessSection />
    </>
  );
}
