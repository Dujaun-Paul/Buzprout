import PageHeader from "../components/PageHeader";
import ProductsSection from "../components/ProductsSection";
import ProcessSection from "../components/ProcessSection";

export default function SolutionsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Solutions"
        title={<>Ready-made tools from real operations</>}
        description="Yaadex, our shipping platform, and other Buzprout-built systems. Use them as-is, customize them, or ask us to build something from scratch."
        cta={{ label: "Talk about your setup", to: "/contact" }}
      />
      <ProductsSection hideHeader />
      <ProcessSection />
    </>
  );
}
