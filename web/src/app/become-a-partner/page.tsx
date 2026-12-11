import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { EnquiryForm } from "@/components/forms/EnquiryForm";

export const metadata: Metadata = {
  title: "Become a Channel Partner",
  description: "Interested in distributing or dealing in VIREX wires and cables? Tell us about your business.",
};

export default function PartnerPage() {
  return (
    <>
      <PageHeader
        title="Become a Channel Partner"
        intro="Tell us about your business and the areas you serve. Our team will get in touch to discuss the next steps."
        crumbs={[{ label: "Home", href: "/" }, { label: "Become a Channel Partner" }]}
      />
      <Container className="max-w-3xl py-14">
        <EnquiryForm kind="dealer-distributor" sourcePage="/become-a-partner" submitLabel="SUBMIT APPLICATION" />
      </Container>
    </>
  );
}
