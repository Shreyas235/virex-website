import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/site";
import { Container } from "./Container";

const productLinks = [
  ["Building wires", "/products/building-wires"],
  ["Power cables", "/products/power-cables"],
  ["Flexible cables", "/products/flexible-cables"],
  ["Control cables", "/products/control-cables"],
];
const quickLinks = [
  ["About VIREX", "/about"],
  ["Quality", "/quality"],
  ["Downloads", "/downloads"],
  ["Become a Partner", "/become-a-partner"],
];

export function Footer() {
  return (
    <footer className="relative bg-primary text-[#C9D4EC]">
      <div aria-hidden className="gold-rule absolute inset-x-0 top-0 h-[4px] rounded-none" />
      <Container className="grid gap-10 pb-8 pt-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Image src="/logo/virex-badge.png" alt="VIREX Powering Every Connection" width={120} height={120} className="h-[120px] w-[120px]" />
          <p className="mt-3 text-sm leading-7">
            {siteConfig.tagline}.
            <br />
            {siteConfig.address}
          </p>
        </div>
        <div>
          <p className="mb-3 font-extrabold tracking-wide text-accent-soft">Products</p>
          <ul className="space-y-2 text-sm">
            {productLinks.map(([label, href]) => (
              <li key={href}><Link href={href} className="hover:text-white">{label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="mb-3 font-extrabold tracking-wide text-accent-soft">Quick links</p>
          <ul className="space-y-2 text-sm">
            {quickLinks.map(([label, href]) => (
              <li key={href}><Link href={href} className="hover:text-white">{label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="mb-3 font-extrabold tracking-wide text-accent-soft">Contact</p>
          <ul className="space-y-2 text-sm">
            <li>{siteConfig.phone}</li>
            <li>{siteConfig.email}</li>
            <li>{siteConfig.hours}</li>
          </ul>
        </div>
      </Container>
      <div className="border-t border-[#2A4A8A]">
        <Container className="flex flex-wrap justify-between gap-3 py-5 text-[13px]">
          <span>{siteConfig.legalName} | {siteConfig.tagline}</span>
          <span className="flex gap-4">
            <Link href="/privacy" className="hover:text-white">Privacy</Link>
            <Link href="/terms" className="hover:text-white">Terms</Link>
          </span>
        </Container>
      </div>
    </footer>
  );
}
