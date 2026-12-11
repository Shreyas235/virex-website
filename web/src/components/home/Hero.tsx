import Link from "next/link";
import { Button } from "../Button";
import { Container } from "../Container";
import { ImagePlaceholder } from "../ImagePlaceholder";
import { quoteHref } from "@/lib/site";

const audiences = [
  { label: "For Homes", href: "/applications" },
  { label: "For Business", href: "/applications" },
  { label: "For Projects", href: quoteHref },
];

export function Hero() {
  return (
    <section className="overflow-hidden bg-primary text-white">
      <Container className="grid items-center gap-10 pb-16 pt-14 lg:grid-cols-2 lg:pb-20 lg:pt-16">
        <div>
          <div className="mb-6 h-1 w-14 bg-accent" />
          <p className="mb-4 text-[13px] font-bold tracking-[0.16em] text-accent-soft">
            VIREX ELECTRICAL WIRES &amp; CABLE SOLUTIONS
          </p>
          <h1 className="mb-5 text-5xl font-extrabold leading-[1.05] md:text-6xl">
            POWERING EVERY CONNECTION.
          </h1>
          <p className="mb-7 max-w-[30rem] text-lg leading-relaxed text-[#DCE4F5]">
            From everyday electrical requirements to demanding project applications, discover wire and cable solutions supported by clear product information and responsive service.
          </p>
          <div className="mb-7 flex flex-wrap gap-3.5">
            <Button href="/products" variant="light">EXPLORE PRODUCTS</Button>
            <Button href="/contact" variant="outlineLight">TALK TO OUR TEAM</Button>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="mr-1 text-[13px] text-[#A9B9DB]">I am looking for</span>
            {audiences.map((a) => (
              <Link
                key={a.label}
                href={a.href}
                className="rounded-full border border-accent-soft px-4 py-2 text-sm font-bold text-accent-soft transition-colors hover:bg-accent-soft hover:text-primary"
              >
                {a.label} →
              </Link>
            ))}
          </div>
        </div>

        <div className="relative mx-auto aspect-square w-full max-w-[540px]">
          <div className="absolute inset-x-0 inset-y-[4%] rounded-full border-2 border-accent opacity-70" />
          <ImagePlaceholder
            dark
            label="Hero image: VIREX product box or coil with copper strands, gold light accents"
            className="absolute inset-x-[14%] inset-y-[12%] rounded"
          />
        </div>
      </Container>
    </section>
  );
}
