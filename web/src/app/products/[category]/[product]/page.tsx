import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Blocks } from "@/components/Blocks";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";
import { ProductCard } from "@/components/products/ProductCard";
import { getProduct, mediaUrl } from "@/lib/strapi";
import { quoteHref } from "@/lib/site";

type Params = Promise<{ category: string; product: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { category, product } = await params;
  const p = await getProduct(category, product);
  if (!p) return {};
  return {
    title: p.seo?.metaTitle ?? `${p.name} | VIREX`,
    description: p.seo?.metaDescription ?? p.shortDescription ?? undefined,
    alternates: p.seo?.canonicalUrl ? { canonical: p.seo.canonicalUrl } : undefined,
    robots: p.seo?.noIndex ? { index: false } : undefined,
  };
}

export default function ProductPage({ params }: { params: Params }) {
  return (
    <Suspense fallback={<p className="py-32 text-center text-muted">Loading…</p>}>
      <ProductContent params={params} />
    </Suspense>
  );
}

const th = "bg-primary px-4 py-3 text-left font-bold text-white";
const td = "border-b border-line px-4 py-3";

async function ProductContent({ params }: { params: Params }) {
  const { category, product } = await params;
  const p = await getProduct(category, product);
  if (!p) notFound();

  const images = p.images ?? [];
  const mainSrc = mediaUrl(images[0]);
  const c = p.construction;
  const specs = p.specTable ?? [];
  const datasheet =
    p.resources?.find((r) => r.documentType === "datasheet" && r.file) ?? p.resources?.find((r) => r.file);

  const facts = [
    { label: "Rated voltage", value: specs[0]?.ratedVoltage },
    { label: "Conductor", value: [c?.conductorMaterial, c?.conductorClassStranding].filter(Boolean).join(", ") },
    { label: "Insulation", value: c?.insulation },
    { label: "Standard", value: p.applicableStandards },
  ].filter((f) => f.value);

  const construction = [
    ["Conductor", [c?.conductorMaterial, c?.conductorClassStranding].filter(Boolean).join(", ")],
    ["Core count", c?.coreCount],
    ["Insulation", c?.insulation],
    ["Sheath", c?.sheath],
    ["Armour / shielding", c?.armourShielding],
  ].filter(([, v]) => v) as [string, string][];

  const nav = [
    ["Overview", "overview"],
    construction.length ? ["Construction", "construction"] : null,
    specs.length ? ["Technical specs", "specs"] : null,
    p.applications?.length ? ["Applications", "applications"] : null,
    p.applicableStandards ? ["Standards", "standards"] : null,
    p.resources?.length ? ["Downloads", "downloads"] : null,
    p.faqs?.length ? ["FAQ", "faq"] : null,
  ].filter(Boolean) as [string, string][];

  const enquiry = `${quoteHref}?product=${encodeURIComponent(p.slug)}`;

  return (
    <>
      <div className="bg-surface">
        <Container className="py-3.5 text-[13px] text-muted">
          <Link href="/" className="hover:text-primary">Home</Link> /{" "}
          <Link href="/products" className="hover:text-primary">Products</Link> /{" "}
          {p.category && (
            <>
              <Link href={`/products/${p.category.slug}`} className="hover:text-primary">{p.category.name}</Link> /{" "}
            </>
          )}
          <span className="font-bold text-primary">{p.name}</span>
        </Container>
      </div>

      <Container className="grid gap-12 py-12 lg:grid-cols-2">
        <div>
          <div className="relative aspect-square overflow-hidden rounded-md bg-surface">
            {mainSrc ? (
              <Image src={mainSrc} alt={images[0]?.alternativeText ?? p.name} fill sizes="50vw" className="object-cover" priority unoptimized />
            ) : (
              <ImagePlaceholder label="Real product image (coil, reel or cross-section)" className="absolute inset-0" />
            )}
          </div>
          {images.length > 1 && (
            <div className="mt-3 grid grid-cols-4 gap-3">
              {images.slice(1, 5).map((im) => {
                const s = mediaUrl(im);
                return s ? (
                  <div key={im.id} className="relative aspect-square overflow-hidden rounded bg-surface">
                    <Image src={s} alt={im.alternativeText ?? p.name} fill sizes="12vw" className="object-cover" unoptimized />
                  </div>
                ) : null;
              })}
            </div>
          )}
        </div>

        <div>
          {p.category && <p className="mb-3 text-[13px] font-bold uppercase tracking-[0.16em] text-secondary">{p.category.name}</p>}
          <h1 className="mb-4 text-4xl font-extrabold leading-tight text-primary md:text-5xl">{p.name}</h1>
          {p.shortDescription && <p className="mb-7 text-[17px] leading-[1.7]">{p.shortDescription}</p>}
          {facts.length > 0 && (
            <dl className="mb-8 grid gap-3 sm:grid-cols-2">
              {facts.map((f) => (
                <div key={f.label} className="border-l-[3px] border-accent bg-surface px-4 py-3.5">
                  <dt className="text-xs font-bold uppercase tracking-wider text-muted">{f.label}</dt>
                  <dd className="mt-1 font-extrabold text-primary">{f.value}</dd>
                </div>
              ))}
            </dl>
          )}
          <div className="flex flex-wrap gap-3.5">
            <Button href={enquiry}>REQUEST PRODUCT DETAILS</Button>
            {datasheet?.file && (
              <a
                href={mediaUrl(datasheet.file) ?? "#"}
                className="inline-block rounded border-2 border-primary px-6 py-3.5 text-sm font-extrabold tracking-wide text-primary transition-colors hover:bg-primary hover:text-white"
              >
                DOWNLOAD DATASHEET
              </a>
            )}
          </div>
        </div>
      </Container>

      <div className="bg-primary">
        <Container className="flex flex-wrap gap-7 text-sm font-bold text-white">
          {nav.map(([label, id], i) => (
            <a key={id} href={`#${id}`} className={`py-4 ${i === 0 ? "border-b-[3px] border-accent" : ""}`}>{label}</a>
          ))}
        </Container>
      </div>

      <Container className="grid gap-12 py-14 lg:grid-cols-[3fr_1fr]">
        <div className="min-w-0 space-y-12">
          <section id="overview" className="scroll-mt-28">
            <h2 className="mb-3.5 text-2xl font-extrabold text-primary">Overview</h2>
            {p.longDescription?.length ? (
              <Blocks content={p.longDescription} />
            ) : (
              <p className="leading-[1.7]">
                VIREX {p.name} is designed for [approved application]. Review the product construction, available sizes, rated voltage, applicable standards and technical documentation below. For project-specific requirements or product clarification, contact the VIREX team.
              </p>
            )}
          </section>

          {construction.length > 0 && (
            <section id="construction" className="scroll-mt-28">
              <h2 className="mb-3.5 text-2xl font-extrabold text-primary">Construction</h2>
              <div className="overflow-x-auto rounded-md">
                <table className="w-full border-separate border-spacing-0 text-sm">
                  <thead><tr><th scope="col" className={`${th} w-1/3`}>Feature</th><th scope="col" className={th}>Detail</th></tr></thead>
                  <tbody>
                    {construction.map(([k, v]) => (
                      <tr key={k}><th scope="row" className={`${td} text-left font-semibold text-primary`}>{k}</th><td className={td}>{v}</td></tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {specs.length > 0 && (
            <section id="specs" className="scroll-mt-28">
              <h2 className="mb-3.5 text-2xl font-extrabold text-primary">Technical specifications</h2>
              <div className="overflow-x-auto rounded-md">
                <table className="w-full border-separate border-spacing-0 text-sm">
                  <thead>
                    <tr>
                      {["Size (mm²)", "Cores", "Voltage", "Temp. range", "Diameter", "Length"].map((h) => (
                        <th key={h} scope="col" className={th}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {specs.map((s) => (
                      <tr key={s.id}>
                        <th scope="row" className={`${td} text-left font-semibold text-primary`}>{s.sizeMm2 ?? "–"}</th>
                        <td className={td}>{s.cores ?? "–"}</td>
                        <td className={td}>{s.ratedVoltage ?? "–"}</td>
                        <td className={td}>{s.temperatureRange ?? "–"}</td>
                        <td className={td}>{s.overallDiameter ?? "–"}</td>
                        <td className={td}>{s.length ?? "–"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {p.applications && p.applications.length > 0 && (
            <section id="applications" className="scroll-mt-28">
              <h2 className="mb-3.5 text-2xl font-extrabold text-primary">Applications</h2>
              <div className="flex flex-wrap gap-2.5">
                {p.applications.map((a) => (
                  <Link key={a.documentId} href={`/applications/${a.slug}`} className="rounded-full border border-line bg-surface px-4 py-2 text-sm font-semibold text-primary hover:border-secondary">
                    {a.name}
                  </Link>
                ))}
              </div>
              {p.installationLimitations && <p className="mt-3 text-sm text-muted">{p.installationLimitations}</p>}
            </section>
          )}

          {p.applicableStandards && (
            <section id="standards" className="scroll-mt-28">
              <h2 className="mb-3.5 text-2xl font-extrabold text-primary">Applicable standards</h2>
              <p className="leading-[1.7]">{p.applicableStandards}</p>
            </section>
          )}

          {p.resources && p.resources.length > 0 && (
            <section id="downloads" className="scroll-mt-28">
              <h2 className="mb-3.5 text-2xl font-extrabold text-primary">Downloads</h2>
              <ul className="space-y-2.5">
                {p.resources.map((r) => (
                  <li key={r.documentId}>
                    <a href={mediaUrl(r.file) ?? "#"} className="flex items-center justify-between gap-4 rounded-md border border-line px-[18px] py-3.5 hover:border-secondary">
                      <span className="font-bold text-primary">
                        {r.title}
                        {(r.version || r.issueDate) && <span className="font-normal text-muted"> · {[r.version, r.issueDate].filter(Boolean).join(", ")}</span>}
                      </span>
                      <span className="text-[13px] font-bold text-secondary">{r.file?.ext?.replace(".", "").toUpperCase() ?? "FILE"} ↓</span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {p.faqs && p.faqs.length > 0 && (
            <section id="faq" className="scroll-mt-28">
              <h2 className="mb-3.5 text-2xl font-extrabold text-primary">Frequently asked questions</h2>
              <div className="divide-y divide-line border-y border-line">
                {p.faqs.map((f) => (
                  <details key={f.documentId} className="group py-4">
                    <summary className="cursor-pointer list-none font-bold text-primary">{f.question}</summary>
                    <div className="mt-3"><Blocks content={f.answer} /></div>
                  </details>
                ))}
              </div>
            </section>
          )}
        </div>

        <aside className="h-fit rounded-md border border-t-4 border-line border-t-accent bg-surface p-7 lg:sticky lg:top-28">
          <h2 className="mb-1.5 text-[22px] font-extrabold text-primary">Request product details</h2>
          <p className="mb-5 text-sm text-muted">Product: {p.name}</p>
          <Button href={enquiry} className="w-full">SEND ENQUIRY</Button>
          <p className="mt-4 text-[13px] leading-relaxed text-muted">Our team will respond with product details and availability.</p>
        </aside>
      </Container>

      {p.relatedProducts && p.relatedProducts.length > 0 && (
        <section className="bg-surface py-16">
          <Container>
            <h2 className="mb-7 text-3xl font-extrabold text-primary">Related products</h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {p.relatedProducts.map((r) => <ProductCard key={r.documentId} product={r} />)}
            </div>
          </Container>
        </section>
      )}
    </>
  );
}
