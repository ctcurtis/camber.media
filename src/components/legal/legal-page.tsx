import Link from "next/link";
import { SectionLabel } from "@/components/editorial/primitives";

export type LegalSection = {
  heading: string;
  paragraphs: string[];
};

type LegalPageProps = {
  eyebrow: string;
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
};

export function LegalPage({
  eyebrow,
  title,
  updated,
  intro,
  sections,
}: LegalPageProps) {
  return (
    <article>
      <header className="border-b border-rule bg-surface/40">
        <div className="mx-auto max-w-3xl px-6 py-16 lg:px-10 lg:py-20">
          <SectionLabel>{eyebrow}</SectionLabel>
          <h1 className="mt-5 font-heading text-4xl font-semibold tracking-[-0.025em] text-balance sm:text-5xl">
            {title}
          </h1>
          <p className="mt-5 font-body text-lg leading-relaxed text-pretty text-muted">
            {intro}
          </p>
          <p className="mt-6 text-[10px] tracking-[0.2em] text-muted-soft uppercase">
            Last updated · {updated}
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-3xl px-6 py-16 lg:px-10 lg:py-20">
        <div className="space-y-12">
          {sections.map((section, index) => (
            <section key={section.heading}>
              <div className="flex items-baseline gap-4">
                <span className="font-heading text-sm font-semibold text-accent/80">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h2 className="font-heading text-2xl font-semibold tracking-[-0.01em] sm:text-[1.75rem]">
                  {section.heading}
                </h2>
              </div>
              <div className="mt-5 space-y-4 border-l border-hairline pl-7">
                {section.paragraphs.map((paragraph, i) => (
                  <p
                    key={i}
                    className="font-body text-[16px] leading-[1.8] text-pretty text-muted"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <div className="mt-16 border-t border-hairline pt-8">
          <Link
            href="/"
            className="group inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.16em] text-muted uppercase transition-colors hover:text-foreground"
          >
            <span
              className="transition-transform group-hover:-translate-x-1"
              aria-hidden
            >
              ←
            </span>
            Back to home
          </Link>
        </div>
      </div>
    </article>
  );
}
