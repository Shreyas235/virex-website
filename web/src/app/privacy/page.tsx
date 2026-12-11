import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function Page() {
  return (
    <>
      <PageHeader title="Privacy Policy" crumbs={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]} />
      <Container className="max-w-3xl py-14">
        <p className="mb-6 rounded border-l-[3px] border-accent bg-surface px-4 py-3 text-sm">
          Draft placeholder. This text must be written or approved by VIREX and its legal adviser before launch.
        </p>
        <div className="space-y-4 leading-[1.75]">
          <p>{siteConfig.legalName} (&ldquo;VIREX&rdquo;) collects the details you submit through our enquiry forms, such as name, company, phone, email, city and your message, so that we can respond to your enquiry.</p>
          <p>[Approved text: how the information is used, who it is shared with, how long it is kept, your rights, and how to contact VIREX about your data.]</p>
          <p>Contact: {siteConfig.email}</p>
        </div>
      </Container>
    </>
  );
}
