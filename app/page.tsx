import { BenefitsPanel } from "@/components/BenefitsPanel";
import { Hero } from "@/components/Hero";
import { HomeMotion } from "@/components/HomeMotion";
import { Intro } from "@/components/Intro";
import { PageShell } from "@/components/PageShell";
import { ProductFeature } from "@/components/ProductFeature";
import { PromoBanner } from "@/components/PromoBanner";
import { QualityStrip } from "@/components/QualityStrip";
import { Review } from "@/components/Review";
import { Subscribe } from "@/components/Subscribe";

export default function Home() {
  return (
    <PageShell>
      <HomeMotion>
        <Hero />
        <Review />
        <BenefitsPanel />
        <Intro />
        <ProductFeature />
        <QualityStrip />
        <PromoBanner />
        <Subscribe />
      </HomeMotion>
    </PageShell>
  );
}
