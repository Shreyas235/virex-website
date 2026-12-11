import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { getProductBySlug } from "@/lib/strapi";

export const metadata: Metadata = {
  title: "Request a Quote",
  description: "Send a product or project enquiry to the VIREX team and we will get back to you.",
};

type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>;

const tabs = [
  { kind: "general", label: "Product enquiry", href: "/get-a-quote" },
  { kind: "project-bulk", label: "Project / bulk", href: "/get-a-quote?type=project-bulk" },
] as const;

export default function QuotePage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <>
      <PageHeader
        title="Request a Quote"
        intro="Tell us what you need and the VIREX team will respond with product details and availability."
        crumbs={[{ label: "Home", href: "/" }, { label: "Request a Quote" }]}
      />
      <Suspense fallback={<p className="py-24 text-center text-muted">Loading…</p>}>
        <QuoteContent searchParams={searchParams} />
      </Suspense>
    </>
  );
}

async function QuoteContent({ searchParams }: { searchParams: SearchParams }) {
  const sp = await searchParams;
  const type = sp.type === "project-bulk" ? "project-bulk" : "general";
  const slug = typeof sp.product === "string" ? sp.product.slice(0, 120) : undefined;
  const product = slug ? await getProductBySlug(slug) : null;
  const kind = product ? "product" : type;

  return (
    <Container className="grid gap-12 py-14 lg:grid-cols-[2fr_1fr]">
      <div>
        <div className="mb-8 flex flex-wrap gap-3">
          {tabs.map((t) => (
            <Link
              key={t.kind}
              href={t.href}
              className={`rounded-full border px-5 py-2 text-sm font-bold ${type === t.kind ? "border-primary bg-primary text-white" : "border-line text-primary hover:border-secondary"}`}
            >
              {t.label}
            </Link>
          ))}
        </div>
        {product && (
          <p className="mb-6 rounded border-l-[3px] border-accent bg-surface px-4 py-3 text-sm">
            Enquiry about: <strong className="text-primary">{product.name}</strong>
          </p>
        )}
        <EnquiryForm
          key={`${kind}-${product?.slug ?? ""}`}
          kind={kind}
          productSlug={product?.slug}
          productName={product?.name}
          sourcePage={slug ? `/get-a-quote?product=${slug}` : `/get-a-quote${type === "project-bulk" ? "?type=project-bulk" : ""}`}
          submitLabel="SEND ENQUIRY"
        />
      </div>
      <aside className="h-fit rounded-md border border-line bg-surface p-7">
        <h2 className="mb-3 text-xl font-extrabold text-primary">Prefer to talk?</h2>
        <p className="text-sm leading-relaxed text-muted">Phone, WhatsApp and email details will appear here once confirmed. [Contact details to confirm]</p>
      </aside>
    </Container>
  );
}
