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
    <section className="relative overflow-hidden bg-primary text-white">
      <div aria-hidden className="gold-glow pointer-events-none absolute inset-0" />
      <Container className="relative grid items-center gap-10 pb-24 pt-14 lg:grid-cols-2 lg:pb-32 lg:pt-16">
        <div>
          <div className="gold-rule mb-6 w-16" />
          <p className="mb-4 text-[13px] font-bold tracking-[0.16em] text-accent-soft">
            VIREX ELECTRICAL WIRES &amp; CABLE SOLUTIONS
          </p>
          <h1 className="mb-5 text-5xl font-extrabold leading-[1.05] md:text-6xl">
            POWERING EVERY <span className="text-gold">CONNECTION.</span>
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
                className="rounded-full border border-accent-soft px-4 py-2 text-sm font-bold text-accent-soft chip-gold hover:text-primary"
              >
                {a.label} →
              </Link>
            ))}
          </div>
        </div>

        <div className="relative mx-auto aspect-square w-full max-w-[540px]">
          <div aria-hidden className="gold-ring gold-ring-spin absolute inset-x-0 inset-y-[4%] rounded-full" />
          <ImagePlaceholder
            dark
            label="Hero image: VIREX product box or coil with copper strands, gold light accents"
            className="absolute inset-x-[14%] inset-y-[12%] rounded"
          />
        </div>
      </Container>
      {/* Wave divider echoing the wave in the VIREX logo */}
      <svg aria-hidden viewBox="0 0 1440 90" preserveAspectRatio="none" className="absolute inset-x-0 bottom-[-1px] h-[56px] w-full md:h-[84px]">
        <defs>
          <linearGradient id="heroGold" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#A87A05" />
            <stop offset=".3" stopColor="#FBE28A" />
            <stop offset=".55" stopColor="#E0A90F" />
            <stop offset=".8" stopColor="#FFF1B8" />
            <stop offset="1" stopColor="#B07F06" />
          </linearGradient>
        </defs>
        <path d="M0,58 C300,8 620,96 940,48 C1180,12 1330,28 1440,52 L1440,90 L0,90 Z" fill="#ffffff" />
        <path d="M0,58 C300,8 620,96 940,48 C1180,12 1330,28 1440,52" fill="none" stroke="url(#heroGold)" strokeWidth="4" />
      </svg>
    </section>
  );
}
