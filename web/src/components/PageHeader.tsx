import Link from "next/link";
import { Container } from "./Container";

export function PageHeader({
  title,
  intro,
  crumbs,
}: {
  title: string;
  intro?: string | null;
  crumbs: { label: string; href?: string }[];
}) {
  return (
    <section className="bg-primary text-white">
      <Container className="py-12 md:py-14">
        <nav aria-label="Breadcrumb" className="mb-5 text-[13px] text-[#A9B9DB]">
          {crumbs.map((c, i) => (
            <span key={c.label}>
              {c.href ? <Link href={c.href} className="hover:text-white">{c.label}</Link> : <span className="text-white">{c.label}</span>}
              {i < crumbs.length - 1 && " / "}
            </span>
          ))}
        </nav>
        <div className="mb-4 h-1 w-14 bg-accent" />
        <h1 className="text-4xl font-extrabold leading-tight md:text-5xl">{title}</h1>
        {intro && <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[#DCE4F5]">{intro}</p>}
      </Container>
    </section>
  );
}
