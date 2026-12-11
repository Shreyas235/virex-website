"use client";

import Link from "next/link";
import { useState } from "react";
import { Container } from "../Container";

// Placeholder articles from the SOW content plan. Will come from Strapi later.
const tabs = [
  {
    id: "popular",
    label: "Popular questions",
    items: [
      "What is the difference between electrical wire and cable?",
      "How to understand wire and cable specifications",
      "How to choose a wire or cable for a project",
    ],
  },
  {
    id: "comparisons",
    label: "Comparisons",
    items: [
      "Copper and aluminium conductors: key differences",
      "Understanding cable insulation and sheath materials",
    ],
  },
  { id: "myths", label: "Myths vs facts", items: ["[Myth vs fact article, coming soon]"] },
];

export function KnowledgeTabs() {
  const [tab, setTab] = useState("popular");
  const current = tabs.find((t) => t.id === tab) ?? tabs[0];

  return (
    <section className="bg-white py-20">
      <Container>
        <p className="mb-3 text-[13px] font-bold tracking-[0.16em] text-secondary">KNOWLEDGE CENTRE</p>
        <h2 className="mb-7 text-3xl font-extrabold leading-tight text-primary md:text-4xl">
          MAKE INFORMED CONNECTIONS.
        </h2>
        <div role="tablist" className="mb-7 flex flex-wrap gap-7 border-b border-line">
          {tabs.map((t) => (
            <button
              key={t.id}
              role="tab"
              type="button"
              aria-selected={t.id === tab}
              onClick={() => setTab(t.id)}
              className={`-mb-px border-b-[3px] py-3 text-[15px] font-bold transition-colors ${
                t.id === tab ? "border-accent text-primary" : "border-transparent text-muted hover:text-primary"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
        <div role="tabpanel" className="grid gap-6 md:grid-cols-3">
          {current.items.map((q) => (
            <Link
              key={q}
              href="/knowledge-centre"
              className="block rounded-md border border-line bg-white p-6 transition-shadow hover:shadow-md"
            >
              <p className="mb-3 text-[19px] font-extrabold leading-snug text-primary">{q}</p>
              <p className="mb-4 text-sm leading-relaxed text-muted">[Short answer, technically reviewed]</p>
              <span className="text-sm font-bold text-secondary">Read more →</span>
            </Link>
          ))}
        </div>
        <div className="mt-6">
          <Link href="/knowledge-centre" className="text-sm font-extrabold text-secondary hover:underline">
            All articles →
          </Link>
        </div>
      </Container>
    </section>
  );
}
