import Link from "next/link";
import { Button } from "../Button";
import { Container } from "../Container";
import { ImagePlaceholder } from "../ImagePlaceholder";
import { megaMenu } from "@/lib/site";

const blocks = [
  { title: "Wires", text: "Wires for homes and buildings. [One-line description to be approved.]", href: "/products/building-wires" },
  { title: "Cables", text: "Cables for businesses, projects and demanding applications. [One-line description to be approved.]", href: "/products" },
];

const chips = [
  ...megaMenu.wires,
  ...megaMenu.cables.flatMap((g) => g.items),
];

export function ProductTypes() {
  return (
    <section className="bg-white py-20">
      <Container>
        <p className="mb-3 text-[13px] font-bold tracking-[0.16em] text-secondary">PRODUCTS</p>
        <h2 className="mb-3.5 text-3xl font-extrabold leading-tight text-primary md:text-4xl">
          FIND THE RIGHT SOLUTION FOR YOUR APPLICATION
        </h2>
        <p className="mb-10 max-w-[45rem] text-[17px] leading-relaxed text-muted">
          Every connection matters. Explore the VIREX range by type, then review construction, key specifications and technical documents on each product page.
        </p>
        <div className="mb-7 grid gap-6 md:grid-cols-2">
          {blocks.map((b) => (
            <div key={b.title} className="gold-card overflow-hidden rounded-md border border-line bg-white">
              <ImagePlaceholder label={`Photo: ${b.title.toLowerCase()} coils`} className="aspect-video w-full" />
              <div className="p-7">
                <h3 className="mb-2.5 text-3xl font-extrabold text-primary">{b.title}</h3>
                <p className="mb-5 leading-relaxed text-muted">{b.text}</p>
                <Button href={b.href} variant="secondary">EXPLORE ALL PRODUCTS</Button>
              </div>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="mr-1.5 text-[13px] text-muted">Candidate categories, to be confirmed:</span>
          {chips.map((c) => (
            <Link
              key={c.href}
              href={c.href}
              className="rounded-full border border-line bg-surface px-4 py-2.5 text-sm font-bold text-primary transition-colors hover:border-secondary hover:text-secondary"
            >
              {c.label}
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
