import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { Container } from "@/components/Container";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";
import { PageHeader } from "@/components/PageHeader";
import { ProductCard } from "@/components/products/ProductCard";
import { getAllProducts, getCategories, mediaUrl } from "@/lib/strapi";

export const metadata: Metadata = {
  title: "Electrical Wires & Cables | VIREX Product Range",
  description:
    "Explore the VIREX wire and cable range. Review product details, applications and available technical datasheets.",
};

export default function ProductsPage() {
  return (
    <>
      <PageHeader
        title="Wires & Cables"
        intro="Explore the VIREX product portfolio by category. Each product page helps you review construction, key specifications, intended applications and technical documents."
        crumbs={[{ label: "Home", href: "/" }, { label: "Products" }]}
      />
      <Suspense fallback={<p className="py-24 text-center text-muted">Loading products…</p>}>
        <Listing />
      </Suspense>
    </>
  );
}

async function Listing() {
  const [categories, products] = await Promise.all([getCategories(), getAllProducts()]);

  if (!categories.length && !products.length) {
    return (
      <Container className="py-24 text-center">
        <p className="text-lg font-bold text-primary">Products will appear here soon.</p>
        <p className="mt-2 text-muted">Add and publish categories and products in the Strapi admin.</p>
      </Container>
    );
  }

  return (
    <>
      {categories.length > 0 && (
        <section className="bg-white py-16">
          <Container>
            <h2 className="mb-8 text-2xl font-extrabold text-primary">Browse by category</h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {categories.map((c) => {
                const src = mediaUrl(c.image);
                return (
                  <Link
                    key={c.documentId}
                    href={`/products/${c.slug}`}
                    className="group overflow-hidden rounded-md border border-line bg-white transition-shadow hover:shadow-md"
                  >
                    <div className="relative aspect-video bg-surface">
                      {src ? (
                        <Image src={src} alt={c.image?.alternativeText ?? c.name} fill sizes="33vw" className="object-cover" unoptimized />
                      ) : (
                        <ImagePlaceholder label="Category photo" className="absolute inset-0" />
                      )}
                    </div>
                    <div className="p-5">
                      <h3 className="mb-1 text-xl font-extrabold text-primary group-hover:text-secondary">{c.name}</h3>
                      {c.description && <p className="mb-3 line-clamp-2 text-sm text-muted">{c.description}</p>}
                      <span className="text-sm font-bold text-secondary">View products →</span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </Container>
        </section>
      )}
      {products.length > 0 && (
        <section className="bg-surface py-16">
          <Container>
            <h2 className="mb-8 text-2xl font-extrabold text-primary">All products</h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {products.map((p) => <ProductCard key={p.documentId} product={p} />)}
            </div>
          </Container>
        </section>
      )}
    </>
  );
}
