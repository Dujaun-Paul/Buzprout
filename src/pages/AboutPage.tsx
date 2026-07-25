import PageHeader from "../components/PageHeader";
import AboutSection from "../components/AboutSection";
import ProductsSection from "../components/ProductsSection";
import WhySection from "../components/WhySection";
import ProcessSection from "../components/ProcessSection";

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title={<>Caribbean-built. Plain talk.</>}
        description="We start with your problem in plain English, then set up the website or software that fixes it."
        cta={{ label: "Let's Improve Your Business", to: "/contact" }}
      />
      <ProductsSection />
      <AboutSection compact />
      <WhySection />
      <ProcessSection />
    </>
  );
}
