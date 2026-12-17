import Link from "next/link";
import { SectionLabel } from "@/components/editorial/primitives";
import { STRATEGY_CALL_URL } from "@/lib/booking";
import { cta } from "@/content";

export function Cta() {
  return (
    <section id="contact" className="border-t border-rule bg-background">
      <div className="mx-auto max-w-2xl px-6 py-20 text-center lg:px-12 lg:py-28">
        <div className="flex justify-center">
          <SectionLabel>{cta.label}</SectionLabel>
        </div>

        <h2 className="mt-6 font-heading text-[1.9rem] font-semibold leading-[1.25] tracking-[-0.02em] text-balance sm:text-4xl sm:leading-[1.08] lg:text-5xl">
          <span className="block md:whitespace-nowrap">{cta.headingLine1}</span>
          <span className="block md:whitespace-nowrap">{cta.headingLine2}</span>
        </h2>

        <p className="font-body mt-6 text-[15px] leading-[1.75] text-pretty text-muted">
          {cta.body}
        </p>

        <div className="mt-12 flex justify-center">
          <Link
            href={STRATEGY_CALL_URL}
            className="group inline-flex h-14 items-center justify-center gap-2.5 rounded-full bg-foreground px-9 text-sm font-semibold text-background shadow-[0_16px_40px_-12px_rgba(20,20,15,0.45)] transition-all hover:-translate-y-0.5 hover:shadow-[0_20px_48px_-12px_rgba(20,20,15,0.55)]"
          >
            {cta.button}
            <span
              className="transition-transform group-hover:translate-x-1"
              aria-hidden
            >
              →
            </span>
          </Link>
        </div>

        <p className="mx-auto mt-10 max-w-md text-sm leading-relaxed text-muted-soft">
          {cta.note}
        </p>
      </div>
    </section>
  );
}
