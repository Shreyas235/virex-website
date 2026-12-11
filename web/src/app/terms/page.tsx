import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = { title: "Terms of Use" };

export default function Page() {
  return (
    <>
      <PageHeader title="Terms of Use" crumbs={[{ label: "Home", href: "/" }, { label: "Terms of Use" }]} />
      <Container className="max-w-3xl py-14">
        <p className="mb-6 rounded border-l-[3px] border-accent bg-surface px-4 py-3 text-sm">
          Draft placeholder. This text must be written or approved by VIREX and its legal adviser before launch.
        </p>
        <div className="space-y-4 leading-[1.75]">
          <p>These terms apply to your use of the VIREX website. Product information is provided for guidance, and final specifications are confirmed by VIREX at the time of quotation.</p>
          <p>[Approved text: use of the website, product information, intellectual property, liability, governing law and jurisdiction.]</p>
        </div>
      </Container>
    </>
  );
}
