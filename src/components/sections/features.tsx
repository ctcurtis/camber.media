import { SectionLabel } from "@/components/editorial/primitives";
import { services } from "@/content";

export function Features() {
  return (
    <section id="features" className="border-t border-rule bg-surface/40">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-12 lg:py-28">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <SectionLabel>{services.label}</SectionLabel>
            <h2 className="mt-4 font-heading text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
              {services.heading}
            </h2>
          </div>
          <p className="max-w-xs font-body text-[15px] leading-relaxed text-muted">
            {services.subtitle}
          </p>
        </div>

        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {services.cards.map((feature, index) => (
            <article
              key={feature.title}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-hairline bg-background/70 p-8 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_24px_48px_-28px_rgba(20,20,15,0.35)] lg:p-10"
            >
              <span
                className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-(image:--gradient-brand) transition-transform duration-300 ease-out group-hover:scale-x-100"
                aria-hidden
              />
              <span className="font-mono text-sm font-medium text-accent/80 transition-colors duration-300 group-hover:text-accent">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-8 font-heading text-[1.7rem] font-semibold tracking-[-0.015em] sm:text-3xl">
                {feature.title}
              </h3>
              <p className="font-body mt-4 text-[15px] leading-[1.75] text-muted">
                {feature.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
