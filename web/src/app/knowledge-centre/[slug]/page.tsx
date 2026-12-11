import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Blocks } from "@/components/Blocks";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { ProductCard } from "@/components/products/ProductCard";
import { getArticle } from "@/lib/strapi";

type Params = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const a = await getArticle(slug);
  if (!a) return {};
  return {
    title: a.seo?.metaTitle ?? a.title,
    description: a.seo?.metaDescription ?? a.excerpt ?? undefined,
    robots: a.seo?.noIndex ? { index: false } : undefined,
  };
}

export default function ArticlePage({ params }: { params: Params }) {
  return (
    <Suspense fallback={<p className="py-32 text-center text-muted">Loading…</p>}>
      <Content params={params} />
    </Suspense>
  );
}

async function Content({ params }: { params: Params }) {
  const { slug } = await params;
  const a = await getArticle(slug);
  if (!a) notFound();
  const related = a.relatedProducts ?? [];
  return (
    <>
      <PageHeader
        title={a.title}
        intro={a.excerpt}
        crumbs={[{ label: "Home", href: "/" }, { label: "Knowledge Centre", href: "/knowledge-centre" }, { label: a.title }]}
      />
      <Container className="max-w-3xl py-14">
        {(a.author || a.technicalReviewer) && (
          <p className="mb-8 text-sm text-muted">
            {a.author && <>Written by {a.author}. </>}
            {a.technicalReviewer && <>Technically reviewed by {a.technicalReviewer}.</>}
          </p>
        )}
        {a.body?.length ? <Blocks content={a.body} /> : <p className="text-muted">This article is being prepared.</p>}
        <div className="mt-12 rounded-md border border-line border-t-4 border-t-accent bg-surface p-7">
          <p className="mb-4 font-bold text-primary">Need help choosing the right product?</p>
          <Button href="/get-a-quote">TALK TO OUR TEAM</Button>
        </div>
      </Container>
      {related.length > 0 && (
        <section className="bg-surface py-16">
          <Container>
            <h2 className="mb-7 text-2xl font-extrabold text-primary">Related products</h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((p) => <ProductCard key={p.documentId} product={p} />)}
            </div>
          </Container>
        </section>
      )}
    </>
  );
}
