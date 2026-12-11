import type { Metadata } from "next";
import { Suspense } from "react";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { getResources, mediaUrl } from "@/lib/strapi";
import type { Resource } from "@/lib/types";

export const metadata: Metadata = {
  title: "Downloads",
  description: "Download VIREX catalogues, datasheets and technical documents.",
};

export default function DownloadsPage() {
  return (
    <>
      <PageHeader
        title="Downloads"
        intro="Catalogues, datasheets and technical documents."
        crumbs={[{ label: "Home", href: "/" }, { label: "Downloads" }]}
      />
      <Suspense fallback={<p className="py-24 text-center text-muted">Loading…</p>}>
        <List />
      </Suspense>
    </>
  );
}

const label = (t: string) => t.replace(/[-_]/g, " ").replace(/^./, (c) => c.toUpperCase());

async function List() {
  const all = await getResources();
  if (!all.length) {
    return <Container className="py-24 text-center text-muted">Documents will appear here once they are approved.</Container>;
  }
  const groups = new Map<string, Resource[]>();
  for (const r of all) groups.set(r.documentType, [...(groups.get(r.documentType) ?? []), r]);
  return (
    <Container className="space-y-12 py-16">
      {[...groups].map(([type, items]) => (
        <section key={type}>
          <h2 className="mb-4 text-2xl font-extrabold text-primary">{label(type)}</h2>
          <ul className="space-y-2.5">
            {items.map((r) => {
              const href = r.leadGated ? `/get-a-quote?doc=${encodeURIComponent(r.title)}` : mediaUrl(r.file) ?? "#";
              return (
                <li key={r.documentId}>
                  <a href={href} className="flex items-center justify-between gap-4 rounded-md border border-line px-[18px] py-3.5 hover:border-secondary">
                    <span className="font-bold text-primary">
                      {r.title}
                      {(r.version || r.issueDate) && <span className="font-normal text-muted"> · {[r.version, r.issueDate].filter(Boolean).join(", ")}</span>}
                    </span>
                    <span className="text-[13px] font-bold text-secondary">{r.leadGated ? "REQUEST →" : `${r.file?.ext?.replace(".", "").toUpperCase() ?? "FILE"} ↓`}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </Container>
  );
}
