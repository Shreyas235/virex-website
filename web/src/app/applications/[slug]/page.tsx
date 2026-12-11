import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { ProductCard } from "@/components/products/ProductCard";
import { getApplication } from "@/lib/strapi";

type Params = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const a = await getApplication(slug);
  if (!a) return {};
  return { title: a.name, description: a.description ?? undefined };
}

export default function ApplicationPage({ params }: { params: Params }) {
  return (
    <Suspense fallback={<p className="py-32 text-center text-muted">Loading…</p>}>
      <Content params={params} />
    </Suspense>
  );
}

async function Content({ params }: { params: Params }) {
  const { slug } = await params;
  const a = await getApplication(slug);
  if (!a) notFound();
  const products = a.products ?? [];
  return (
    <>
      <PageHeader
        title={a.name}
        intro={a.description}
        crumbs={[{ label: "Home", href: "/" }, { label: "Applications", href: "/applications" }, { label: a.name }]}
      />
      <Container className="py-16">
        {products.length ? (
          <>
            <h2 className="mb-8 text-2xl font-extrabold text-primary">Products for this application</h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {products.map((p) => <ProductCard key={p.documentId} product={p} />)}
            </div>
          </>
        ) : (
          <p className="py-12 text-center text-muted">Products for this application will be added soon.</p>
        )}
      </Container>
    </>
  );
}
