import type { ReactNode } from "react";
import type { BlockNode } from "@/lib/types";

/* eslint-disable @typescript-eslint/no-explicit-any */

function renderInline(nodes: any[] = []): ReactNode {
  return nodes.map((n, i) => {
    if (n.type === "link") {
      return (
        <a key={i} href={n.url} className="font-semibold text-secondary underline">
          {renderInline(n.children)}
        </a>
      );
    }
    let el: ReactNode = n.text;
    if (n.bold) el = <strong>{el}</strong>;
    if (n.italic) el = <em>{el}</em>;
    if (n.underline) el = <u>{el}</u>;
    if (n.code) el = <code className="rounded bg-surface px-1">{el}</code>;
    return <span key={i}>{el}</span>;
  });
}

// Small renderer for Strapi rich text (paragraphs, headings, lists, quotes).
export function Blocks({ content }: { content?: BlockNode[] | null }) {
  if (!content?.length) return null;
  return (
    <div className="space-y-4 text-base leading-[1.7] text-ink">
      {content.map((b, i) => {
        switch (b.type) {
          case "heading": {
            const cls = "font-extrabold text-primary";
            return b.level && b.level <= 2 ? (
              <h3 key={i} className={`${cls} text-xl`}>{renderInline(b.children)}</h3>
            ) : (
              <h4 key={i} className={`${cls} text-lg`}>{renderInline(b.children)}</h4>
            );
          }
          case "list": {
            const items = (b.children ?? []).map((li: any, j: number) => (
              <li key={j}>{renderInline(li.children)}</li>
            ));
            return b.format === "ordered" ? (
              <ol key={i} className="list-decimal space-y-1 pl-6">{items}</ol>
            ) : (
              <ul key={i} className="list-disc space-y-1 pl-6">{items}</ul>
            );
          }
          case "quote":
            return (
              <blockquote key={i} className="border-l-4 border-accent pl-4 italic">
                {renderInline(b.children)}
              </blockquote>
            );
          default:
            return <p key={i}>{renderInline(b.children)}</p>;
        }
      })}
    </div>
  );
}
