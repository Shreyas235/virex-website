import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { Container } from "@/components/Container";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";
import { PageHeader } from "@/components/PageHeader";
import { getApplications, mediaUrl } from "@/lib/strapi";

export const metadata: Metadata = {
  title: "Applications",
  description: "Find VIREX wires and cables by application: homes, buildings, industry and projects.",
};

export default function ApplicationsPage() {
  return (
    <>
      <PageHeader
        title="Applications"
        intro="Start from where the wire or cable will be used, then review the products intended for that application."
        crumbs={[{ label: "Home", href: "/" }, { label: "Applications" }]}
      />
      <Suspense fallback={<p className="py-24 text-center text-muted">Loading…</p>}>
        <List />
      </Suspense>
    </>
  );
}

async function List() {
  const apps = await getApplications();
  if (!apps.length) {
    return <Container className="py-24 text-center text-muted">Applications will appear here soon.</Container>;
  }
  return (
    <Container className="grid gap-6 py-16 sm:grid-cols-2 lg:grid-cols-3">
      {apps.map((a) => {
        const src = mediaUrl(a.image);
        return (
          <Link key={a.documentId} href={`/applications/${a.slug}`} className="group overflow-hidden rounded-md border border-line bg-white transition-shadow hover:shadow-md">
            <div className="relative aspect-video bg-surface">
              {src ? <Image src={src} alt={a.image?.alternativeText ?? a.name} fill sizes="33vw" className="object-cover" unoptimized /> : <ImagePlaceholder label="Application photo" className="absolute inset-0" />}
            </div>
            <div className="p-5">
              <h2 className="mb-1 text-xl font-extrabold text-primary group-hover:text-secondary">{a.name}</h2>
              {a.description && <p className="mb-3 line-clamp-2 text-sm text-muted">{a.description}</p>}
              <span className="text-sm font-bold text-secondary">View products →</span>
            </div>
          </Link>
        );
      })}
    </Container>
  );
}
