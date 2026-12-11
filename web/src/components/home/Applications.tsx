import Link from "next/link";
import { Container } from "../Container";
import { ImagePlaceholder } from "../ImagePlaceholder";

// Show only segments VIREX confirms.
const apps = [
  { label: "Residential & buildings", slug: "residential-buildings" },
  { label: "Commercial", slug: "commercial" },
  { label: "Industrial", slug: "industrial" },
  { label: "Infrastructure", slug: "infrastructure" },
  { label: "Agriculture", slug: "agriculture" },
  { label: "Solar & renewables", slug: "solar-renewables" },
];

export function Applications() {
  return (
    <section className="bg-white py-20">
      <Container>
        <h2 className="mb-3.5 text-3xl font-extrabold leading-tight text-primary md:text-4xl">
          POWERING SPACES. SUPPORTING INDUSTRIES.
        </h2>
        <p className="mb-10 max-w-[45rem] text-[17px] leading-relaxed text-muted">
          From buildings and commercial spaces to industrial and infrastructure requirements, select an application to view relevant product categories.
        </p>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {apps.map((a) => (
            <Link
              key={a.slug}
              href={`/applications/${a.slug}`}
              className="group relative block aspect-[3/2] overflow-hidden rounded-md"
            >
              <ImagePlaceholder
                label={`Application photo: ${a.label}`}
                className="absolute inset-0 transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <span className="absolute inset-x-0 bottom-0 bg-primary px-[18px] py-3.5 text-base font-extrabold text-white">
                {a.label}
              </span>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
