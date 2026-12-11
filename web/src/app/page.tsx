import { Hero } from "@/components/home/Hero";
import { ProductTypes } from "@/components/home/ProductTypes";
import { WhyVirex } from "@/components/home/WhyVirex";
import { HelpChoosing } from "@/components/home/HelpChoosing";
import { Applications } from "@/components/home/Applications";
import { KnowledgeTabs } from "@/components/home/KnowledgeTabs";
import { QualityStats } from "@/components/home/QualityStats";
import { CtaBanners } from "@/components/home/CtaBanners";

export default function Home() {
  return (
    <>
      <Hero />
      <ProductTypes />
      <WhyVirex />
      <HelpChoosing />
      <Applications />
      <KnowledgeTabs />
      <QualityStats />
      <CtaBanners />
    </>
  );
}
