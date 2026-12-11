import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { ProductCard } from "@/components/products/ProductCard";
import { getCategory, getProductsByCategory } from "@/lib/strapi";

type Params = Promise<{ category: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { category } = await params;
  const c = await getCategory(category);
  if (!c) return {};
  return {
    title: c.seo?.metaTitle ?? `${c.name} | VIREX Product Range`,
    description: c.seo?.metaDescription ?? c.description ?? undefined,
    alternates: c.seo?.canonicalUrl ? { canonical: c.seo.canonicalUrl } : undefined,
    robots: c.seo?.noIndex ? { index: false } : undefined,
  };
}

export default function CategoryPage({ params }: { params: Params }) {
  return (
    <Suspense fallback={<p className="py-32 text-center text-muted">Loading…</p>}>
      <CategoryContent params={params} />
    </Suspense>
  );
}

async function CategoryContent({ params }: { params: Params }) {
  const { category } = await params;
  const [c, products] = await Promise.all([getCategory(category), getProductsByCategory(category)]);
  if (!c) notFound();

  return (
    <>
      <PageHeader
        title={c.name}
        intro={c.description}
        crumbs={[{ label: "Home", href: "/" }, { label: "Products", href: "/products" }, { label: c.name }]}
      />
      <section className="bg-white py-16">
        <Container>
          {products.length ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {products.map((p) => <ProductCard key={p.documentId} product={p} />)}
            </div>
          ) : (
            <p className="py-12 text-center text-muted">Products in this category will be added soon.</p>
          )}
        </Container>
      </section>
    </>
  );
}
