import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { Container } from "@/components/Container";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";
import { PageHeader } from "@/components/PageHeader";
import { getArticles, mediaUrl } from "@/lib/strapi";

export const metadata: Metadata = {
  title: "Knowledge Centre",
  description: "Practical guidance on choosing and using electrical wires and cables.",
};

type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>;

const topics = [
  { key: "", label: "All" },
  { key: "popular-questions", label: "Popular questions" },
  { key: "comparisons", label: "Comparisons" },
  { key: "myths-vs-facts", label: "Myths vs facts" },
];

export default function KnowledgePage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <>
      <PageHeader
        title="Knowledge Centre"
        intro="Clear answers to common questions about wires and cables."
        crumbs={[{ label: "Home", href: "/" }, { label: "Knowledge Centre" }]}
      />
      <Suspense fallback={<p className="py-24 text-center text-muted">Loading…</p>}>
        <List searchParams={searchParams} />
      </Suspense>
    </>
  );
}

async function List({ searchParams }: { searchParams: SearchParams }) {
  const sp = await searchParams;
  const topic = typeof sp.topic === "string" && topics.some((t) => t.key === sp.topic) ? sp.topic : "";
  const articles = await getArticles(topic || undefined);
  return (
    <Container className="py-14">
      <div className="mb-10 flex flex-wrap gap-3">
        {topics.map((t) => (
          <Link
            key={t.key}
            href={t.key ? `/knowledge-centre?topic=${t.key}` : "/knowledge-centre"}
            className={`rounded-full border px-5 py-2 text-sm font-bold ${topic === t.key ? "border-primary bg-primary text-white" : "border-line text-primary hover:border-secondary"}`}
          >
            {t.label}
          </Link>
        ))}
      </div>
      {articles.length ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((a) => {
            const src = mediaUrl(a.coverImage);
            return (
              <Link key={a.documentId} href={`/knowledge-centre/${a.slug}`} className="group overflow-hidden rounded-md border border-line bg-white transition-shadow hover:shadow-md">
                <div className="relative aspect-video bg-surface">
                  {src ? <Image src={src} alt={a.coverImage?.alternativeText ?? a.title} fill sizes="33vw" className="object-cover" unoptimized /> : <ImagePlaceholder label="Article image" className="absolute inset-0" />}
                </div>
                <div className="p-5">
                  <h2 className="mb-2 text-lg font-extrabold text-primary group-hover:text-secondary">{a.title}</h2>
                  {a.excerpt && <p className="line-clamp-3 text-sm text-muted">{a.excerpt}</p>}
                </div>
              </Link>
            );
          })}
        </div>
      ) : (
        <p className="py-12 text-center text-muted">Articles will appear here soon.</p>
      )}
    </Container>
  );
}
