import { quoteBanner } from "@/content";

export function QuoteBanner() {
  return (
    <section className="relative overflow-hidden bg-dark py-20 text-white lg:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 55% 50% at 15% 15%, rgba(111,122,84,0.18), transparent 60%)",
        }}
      />

      <div className="relative mx-auto max-w-4xl px-6 text-center lg:px-12">
        <span
          className="font-heading text-6xl leading-none text-accent-soft/50 sm:text-7xl"
          aria-hidden
        >
          &ldquo;
        </span>
        <figure className="-mt-4">
          <blockquote className="font-heading text-2xl font-medium leading-[1.35] tracking-[-0.015em] text-balance text-white sm:text-3xl lg:text-[2.4rem]">
            {quoteBanner.quote}
          </blockquote>
          <figcaption className="mt-8 font-mono text-lg tracking-[0.18em] text-white/45 uppercase">
            {quoteBanner.attribution}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
