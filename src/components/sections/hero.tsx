import { ShieldCheck } from "lucide-react";
import Link from "next/link";
import { STRATEGY_CALL_URL } from "@/lib/booking";
import { hero } from "@/content";
import { HeroBackgroundLoader } from "@/components/sections/hero-background-loader";
import { HERO_BACKGROUND } from "@/components/sections/hero-background.constants";

export function Hero() {
  return (
    <section
      id="publishers"
      className="relative -mt-18 flex min-h-svh flex-col overflow-hidden pt-18"
      style={{ backgroundColor: HERO_BACKGROUND }}
    >
      <HeroBackgroundLoader />
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-end px-6 pt-16 pb-6 sm:justify-center sm:py-16 lg:px-12 lg:py-20">
        <div className="max-w-3xl">
          <article>
            <h1 className="font-heading text-[2.4rem] font-bold leading-[1.04] tracking-[-0.03em] text-foreground sm:text-[3.4rem] lg:text-[4rem]">
              {hero.title}
              <br />
              <span className="text-gradient">{hero.titleAccent}</span>
            </h1>

            <p className="mt-4 max-w-md text-[17px] leading-[1.75] text-pretty text-muted sm:mt-7">
              {hero.intro}
            </p>

            <div className="mt-9 hidden w-full flex-col gap-3 sm:flex sm:w-auto sm:flex-row sm:items-center sm:gap-4">
              <Link
                href={STRATEGY_CALL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex h-13 w-full items-center justify-center gap-2.5 rounded-full bg-foreground px-8 text-sm font-semibold text-background shadow-[0_16px_40px_-12px_rgba(20,20,15,0.45)] transition-all hover:-translate-y-0.5 hover:shadow-[0_20px_48px_-12px_rgba(20,20,15,0.55)] sm:w-auto"
              >
                {hero.primaryCta}
                <span
                  className="transition-transform group-hover:translate-x-1"
                  aria-hidden
                >
                  →
                </span>
              </Link>
              <Link
                href="#features"
                className="inline-flex h-13 w-full items-center justify-center gap-2 rounded-full border border-rule px-6 text-sm font-medium text-muted transition-colors hover:border-foreground/30 hover:text-foreground sm:w-auto"
              >
                {hero.secondaryCta}
              </Link>
            </div>

            <div className="mt-6 flex max-w-md items-center gap-4 rounded-2xl border border-hairline bg-background/70 p-4 backdrop-blur sm:mt-10 sm:p-5">
              <span
                className="flex aspect-square w-16 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent"
                aria-hidden
              >
                <ShieldCheck className="h-6 w-6" strokeWidth={1.75} />
              </span>
              <div>
                <p className="font-heading text-[15px] font-semibold tracking-[-0.01em] text-foreground">
                  {hero.badgeTitle}
                </p>
                <p className="mt-1 text-[13px] leading-relaxed text-muted">
                  {hero.badgeBody}
                </p>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
