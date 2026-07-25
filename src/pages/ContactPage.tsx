import PageHeader from "../components/PageHeader";
import ContactSection from "../components/ContactSection";
import FaqSection from "../components/FaqSection";

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title={
          <>
            What business problem<br />
            <span className="text-primary">are you solving?</span>
          </>
        }
        description="Tell us what's slowing you down. We'll point you to the right fix on a free call."
      />
      <ContactSection compact />
      <FaqSection />
    </>
  );
}
