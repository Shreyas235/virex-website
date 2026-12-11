import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";
import { PageHeader } from "@/components/PageHeader";
import { CtaBanners } from "@/components/home/CtaBanners";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "About VIREX",
  description: "Learn about VIREX wires and cables, our approach to quality and the people behind the brand.",
};

const principles = [
  ["Clarity", "Clear product information so buyers, electricians and project teams can choose with confidence."],
  ["Quality focus", "[Approved quality statement. Add only verified facts and certifications.]"],
  ["Reliable support", "[Approved support and service statement.]"],
  ["Partnership", "[Approved statement about working with dealers, distributors and project teams.]"],
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="About VIREX"
        intro={`${siteConfig.tagline}. [Approved one-line company introduction]`}
        crumbs={[{ label: "Home", href: "/" }, { label: "About VIREX" }]}
      />

      <section className="bg-white py-16">
        <Container className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <h2 className="mb-4 text-3xl font-extrabold text-primary">Who we are</h2>
            <p className="mb-4 leading-[1.75]">
              VIREX is a wires and cables brand from {siteConfig.legalName}. [Approved company story: when and why VIREX started, what it makes, where it is based.]
            </p>
            <p className="leading-[1.75]">[Approved paragraph on manufacturing, product range and markets served.]</p>
          </div>
          <ImagePlaceholder label="Factory or team photo" className="aspect-[4/3] w-full" />
        </Container>
      </section>

      <section className="bg-surface py-16">
        <Container>
          <h2 className="mb-8 text-3xl font-extrabold text-primary">What guides us</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {principles.map(([t, d]) => (
              <div key={t} className="rounded-md border border-line border-t-4 border-t-accent bg-white p-6">
                <h3 className="mb-2 text-lg font-extrabold text-primary">{t}</h3>
                <p className="text-sm leading-relaxed text-muted">{d}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-white py-16">
        <Container className="flex flex-wrap items-center justify-between gap-6">
          <div>
            <h2 className="mb-2 text-2xl font-extrabold text-primary">Explore the VIREX range</h2>
            <p className="text-muted">Review products, applications and technical documents.</p>
          </div>
          <Button href="/products">EXPLORE PRODUCTS</Button>
        </Container>
      </section>

      <CtaBanners />
    </>
  );
}
