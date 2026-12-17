import Image from "next/image";
import { HeroMetricsPanel } from "@/components/sections/hero-metrics-panel";
import { proof } from "@/content";

const logoClassName = "h-7 w-auto object-contain sm:h-8";

const partners = [
  {
    name: "Financial Times",
    src: "/customer-logos/1.png",
    width: 3840,
    height: 2160,
  },
  {
    name: "The Guardian",
    src: "/customer-logos/2.png",
    width: 3840,
    height: 1263,
  },
  {
    name: "The Washington Post",
    src: "/customer-logos/3.png",
    width: 3840,
    height: 598,
  },
  {
    name: "The Wall Street Journal",
    src: "/customer-logos/4.png",
    width: 3000,
    height: 2000,
  },
];

export function ProofStrip() {
  return (
    <section className="border-y border-rule bg-surface/40">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-12 lg:py-20">
        {/* <div className="flex items-center justify-center gap-4">
          <span className="h-px w-8 bg-hairline sm:w-12" aria-hidden />
          <p className="text-center font-mono text-[10px] tracking-[0.26em] text-muted-soft uppercase">
            Trusted by leading publishers
          </p>
          <span className="h-px w-8 bg-hairline sm:w-12" aria-hidden />
        </div>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-x-10 gap-y-6 sm:gap-x-14">
          {partners.map((partner) => (
            <Image
              key={partner.name}
              src={partner.src}
              alt={partner.name}
              width={partner.width}
              height={partner.height}
              className={`${logoClassName} opacity-45 transition-opacity duration-300 hover:opacity-75`}
              unoptimized
            />
          ))}
        </div> */}

        <div className="mt-16 grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div>
            <h2 className="font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
              {proof.heading}
            </h2>
            <p className="mt-4 max-w-md text-[15px] leading-[1.7] text-pretty text-muted">
              {proof.body}
            </p>
          </div>

          <div className="relative">
            <HeroMetricsPanel />
          </div>
        </div>
      </div>
    </section>
  );
}
