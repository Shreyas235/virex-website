import Link from "next/link";
import { Container } from "./Container";

// Gold highlight: the word VIREX if present, else the "&" symbol, else the last word (the whole title if it is one word).
function GoldTitle({ title }: { title: string }) {
  const words = title.split(" ");
  let i = words.findIndex((w) => w.replace(/[^A-Za-z]/g, "").toUpperCase() === "VIREX");
  // No VIREX: highlight the "&" symbol if there is one, else the last word.
  if (i < 0) i = words.indexOf("&");
  if (i < 0) i = words.length - 1;
  return (
    <>
      {words.slice(0, i).join(" ")}
      {i > 0 && " "}
      <span className="text-gold">{words[i]}</span>
      {i < words.length - 1 && " " + words.slice(i + 1).join(" ")}
    </>
  );
}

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
    <section className="relative overflow-hidden bg-primary text-white">
      <div aria-hidden className="gold-glow pointer-events-none absolute inset-0" />
      <Container className="relative py-12 md:py-14">
        <nav aria-label="Breadcrumb" className="mb-5 text-[13px] text-[#A9B9DB]">
          {crumbs.map((c, i) => (
            <span key={c.label}>
              {c.href ? <Link href={c.href} className="hover:text-white">{c.label}</Link> : <span className="text-white">{c.label}</span>}
              {i < crumbs.length - 1 && " / "}
            </span>
          ))}
        </nav>
        <div className="gold-rule mb-4 w-16" />
        <h1 className="text-4xl font-extrabold leading-tight md:text-5xl"><GoldTitle title={title} /></h1>
        {intro && <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[#DCE4F5]">{intro}</p>}
      </Container>
      <div aria-hidden className="gold-rule absolute inset-x-0 bottom-0 h-[3px] rounded-none" />
    </section>
  );
}
