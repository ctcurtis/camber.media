import { valueBanner } from "@/content";

export function ValueBanner() {
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-4xl px-6 py-20 text-center lg:px-12 lg:py-28">
        <div
          className="mx-auto mb-9 flex items-center justify-center gap-3"
          aria-hidden
        >
          <span className="h-px w-10 bg-accent/40" />
          <span className="h-1.5 w-1.5 rotate-45 bg-accent" />
          <span className="h-px w-10 bg-accent/40" />
        </div>
        <p className="font-heading text-[1.9rem] font-semibold leading-[1.25] tracking-[-0.02em] text-balance text-foreground sm:text-[2.25rem] lg:text-[2.7rem]">
          {valueBanner.lead}{" "}
          <span className="text-gradient">{valueBanner.accent}</span>
        </p>
      </div>
    </section>
  );
}
