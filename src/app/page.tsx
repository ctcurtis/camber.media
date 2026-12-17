import { Cta } from "@/components/sections/cta";
import { Features } from "@/components/sections/features";
import { Hero } from "@/components/sections/hero";
import { HeroBenefits } from "@/components/sections/hero-benefits";
import { ProofStrip } from "@/components/sections/proof-strip";
import { QuoteBanner } from "@/components/sections/quote-banner";
import { ValueBanner } from "@/components/sections/value-banner";
import { WhyCamber } from "@/components/sections/why-camber";

export default function Home() {
  return (
    <>
      <Hero />
      <QuoteBanner />
      <HeroBenefits />
      <ProofStrip />
      <ValueBanner />
      <Features />
      <WhyCamber />
      <Cta />
    </>
  );
}
