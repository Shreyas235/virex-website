import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Contact the VIREX team for product information, quotes and partnership enquiries.",
};

export default function ContactPage() {
  const details = [
    ["Phone", siteConfig.phone],
    ["Email", siteConfig.email],
    ["Address", siteConfig.address],
    ["Business hours", siteConfig.hours],
  ];
  return (
    <>
      <PageHeader
        title="Contact VIREX"
        intro="Send us a message and the team will get back to you."
        crumbs={[{ label: "Home", href: "/" }, { label: "Contact Us" }]}
      />
      <Container className="grid gap-12 py-14 lg:grid-cols-[2fr_1fr]">
        <div>
          <h2 className="mb-6 text-2xl font-extrabold text-primary">Send an enquiry</h2>
          <EnquiryForm kind="general" sourcePage="/contact" />
        </div>
        <aside className="h-fit rounded-md border border-line border-t-4 border-t-accent bg-surface p-7">
          <h2 className="mb-5 text-xl font-extrabold text-primary">Contact details</h2>
          <dl className="space-y-4 text-sm">
            {details.map(([k, v]) => (
              <div key={k}>
                <dt className="text-xs font-bold uppercase tracking-wider text-muted">{k}</dt>
                <dd className="mt-1 font-semibold text-primary">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-6 flex h-40 items-center justify-center rounded border border-dashed border-line bg-white text-sm text-muted">
            Map to be added
          </div>
        </aside>
      </Container>
    </>
  );
}
