import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Quality & Compliance",
  description: "How VIREX approaches product quality, testing and standards. Documents are published once verified.",
};

const areas = [
  ["Product specifications", "Clear construction and rating details on every product page."],
  ["Testing & inspection", "[Approved description of testing and inspection process]"],
  ["Standards", "[Applicable standards: add only those VIREX can evidence]"],
  ["Certificates & reports", "[Certificates and test reports: add when verified and approved]"],
];

export default function QualityPage() {
  return (
    <>
      <PageHeader
        title="Quality & Compliance"
        intro="Product confidence begins with clear specifications and disciplined quality practices."
        crumbs={[{ label: "Home", href: "/" }, { label: "Quality" }]}
      />
      <section className="bg-white py-16">
        <Container className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <h2 className="mb-4 text-3xl font-extrabold text-primary">Our approach</h2>
            <p className="mb-4 leading-[1.75]">[Approved overview of VIREX quality practices, from raw material checks to final inspection.]</p>
            <p className="text-sm text-muted">Certifications, standards and test results are shown only once VIREX has verified and approved them.</p>
          </div>
          <ImagePlaceholder label="Factory or testing photo (client to provide)" className="aspect-[5/4] w-full rounded-md" />
        </Container>
      </section>
      <section className="bg-surface py-16">
        <Container>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {areas.map(([t, d]) => (
              <div key={t} className="rounded-md border border-line border-t-4 border-t-accent bg-white p-6">
                <h3 className="mb-2 text-lg font-extrabold text-primary">{t}</h3>
                <p className="text-sm leading-relaxed text-muted">{d}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>
      <section className="bg-white py-14">
        <Container className="flex flex-wrap items-center justify-between gap-6">
          <p className="text-lg font-bold text-primary">Looking for a datasheet or certificate?</p>
          <Button href="/downloads">GO TO DOWNLOADS</Button>
        </Container>
      </section>
    </>
  );
}
