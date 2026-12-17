import {
  PullQuote,
  SectionLabel,
  SectionRule,
} from "@/components/editorial/primitives";
import { whyCamber } from "@/content";

export function WhyCamber() {
  return (
    <section
      id="why"
      className="relative overflow-hidden bg-dark py-20 text-white lg:py-28"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 60% 50% at 85% 10%, rgba(111,122,84,0.18), transparent 60%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-12">
        <div className="mt-0 grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-20">
          <div>
            <p className="font-mono text-xs tracking-[0.18em] text-white/45 uppercase">
              {whyCamber.eyebrow}
            </p>
            <PullQuote className="mt-8 border-accent-soft pl-6 text-white sm:text-[2.1rem] lg:text-[2.6rem]">
              {whyCamber.pullQuote}
            </PullQuote>
          </div>

          <div>
            <p className="font-body text-xl leading-[1.8] text-pretty text-white/75">
              {whyCamber.body}
            </p>

            <div className="mt-12 grid grid-cols-3 divide-x divide-white/10 border-t border-white/10 pt-10">
              {whyCamber.stats.map((item) => (
                <div key={item.value} className="px-2 first:pl-0">
                  <p className="font-heading text-2xl font-semibold tracking-[-0.02em] text-accent-soft">
                    {item.value}
                  </p>
                  <p className="mt-2 font-mono text-[10px] leading-relaxed tracking-widest whitespace-pre-line text-white/45 uppercase">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>

            <SectionRule className="mt-10 border-white/15" />
            <p className="mt-6 font-mono text-[11px] leading-relaxed tracking-[0.12em] text-white/40 uppercase">
              {whyCamber.footer}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
