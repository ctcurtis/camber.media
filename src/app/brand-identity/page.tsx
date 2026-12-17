import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { HeroBackground } from "@/components/sections/hero-background";
import { SectionLabel, SectionRule } from "@/components/editorial/primitives";

export const metadata: Metadata = {
  title: "Brand Identity | Camber Media",
  description: "Internal brand reference for Camber Media.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
};

const panelClassName =
  "overflow-hidden rounded-[1.75rem] border border-hairline bg-[#f3f1eb] shadow-[0_2px_4px_-2px_rgba(20,20,15,0.12),0_24px_48px_-24px_rgba(20,20,15,0.28),0_48px_96px_-40px_rgba(20,20,15,0.32)] ring-1 ring-white/40";

function colorBrightness(hex: string) {
  const normalized = hex.replace("#", "");
  const r = Number.parseInt(normalized.slice(0, 2), 16);
  const g = Number.parseInt(normalized.slice(2, 4), 16);
  const b = Number.parseInt(normalized.slice(4, 6), 16);
  return 0.299 * r + 0.587 * g + 0.114 * b;
}

function colorsByBrightness<
  T extends {
    hex: string;
  },
>(colors: T[]) {
  return [...colors].sort(
    (a, b) => colorBrightness(b.hex) - colorBrightness(a.hex),
  );
}

const typefaces = [
  {
    name: "Cormorant Garamond",
    role: "Brand wordmark",
    className: "font-brand",
    sample: "Camber Media",
    sampleClass: "text-4xl font-medium uppercase tracking-[0.18em] sm:text-5xl",
    rationale:
      "A high-contrast display serif with sharp, elongated serifs that echo the logo mark. Reserved exclusively for the wordmark, it gives the name a quiet, editorial authority without competing with content.",
  },
  {
    name: "Newsreader",
    role: "Headlines",
    className: "font-heading",
    sample: "Sustainable growth infrastructure",
    sampleClass: "text-3xl font-semibold tracking-[-0.02em] sm:text-4xl",
    rationale:
      "A contemporary newspaper serif built for screens. It carries the broadsheet tone of the site while staying crisp at large sizes: confident, never decorative.",
  },
  {
    name: "Source Serif 4",
    role: "Editorial body",
    className: "font-body",
    sample:
      "Camber gives premium publishers the infrastructure to grow audience, scale impressions, and increase revenue.",
    sampleClass: "text-lg leading-relaxed",
    rationale:
      "A readable, optically-balanced serif for longer passages. It signals substance and editorial seriousness, distinguishing prose from the interface around it.",
  },
  {
    name: "Inter",
    role: "Interface & labels",
    className: "font-sans",
    sample: "REQUEST EARLY ACCESS · For Publishers · 1.2B impressions",
    sampleClass: "text-sm tracking-[0.04em]",
    rationale:
      "A neutral grotesque for navigation, labels, buttons, and data. Its clarity at small sizes keeps the utilitarian layer legible and out of the way of the serifs.",
  },
];

const colorGroups = [
  {
    title: "Core",
    colors: [
      {
        name: "Bone",
        token: "--background",
        hex: "#F5F2EB",
        usage: "Primary canvas. A warm newsprint tone that softens contrast.",
        border: true,
      },
      {
        name: "Ink",
        token: "--foreground",
        hex: "#14140F",
        usage: "Primary text and high-emphasis marks.",
      },
      {
        name: "Near Black",
        token: "--dark",
        hex: "#16160F",
        usage: "Inverted sections, footer, and editorial contrast bands.",
      },
    ],
  },
  {
    title: "Olive accent",
    colors: [
      {
        name: "Olive",
        token: "--accent",
        hex: "#6F7A54",
        usage: "The signal of growth. Used sparingly for emphasis and CTAs.",
      },
      {
        name: "Olive Dark",
        token: "--accent-dark",
        hex: "#565F40",
        usage: "Hover and active states for accent elements.",
      },
      {
        name: "Olive Soft",
        token: "--accent-soft",
        hex: "#8A936F",
        usage: "Accent on dark backgrounds where olive needs to lift.",
      },
    ],
  },
  {
    title: "Neutrals",
    colors: [
      {
        name: "Surface",
        token: "--surface",
        hex: "#ECE7DC",
        usage: "Section bands and quiet background shifts.",
        border: true,
      },
      {
        name: "Panel",
        token: "n/a",
        hex: "#F3F1EB",
        usage:
          "Raised hero panels and metrics cards. Lighter and less yellow than surface.",
        border: true,
      },
      {
        name: "Muted",
        token: "--muted",
        hex: "#57564E",
        usage: "Secondary text and supporting copy.",
      },
      {
        name: "Muted Soft",
        token: "--muted-soft",
        hex: "#8A887D",
        usage: "Tertiary labels, captions, and metadata.",
      },
    ],
  },
];

export default function BrandIdentityPage() {
  return (
    <article>
      <header className="relative overflow-hidden border-b border-rule">
        <HeroBackground />
        <div className="relative z-10 mx-auto max-w-7xl px-6 pt-20 pb-20 lg:px-12 lg:pt-28 lg:pb-24">
          <SectionLabel>Internal · Brand Identity</SectionLabel>
          <h1 className="mt-12 font-heading text-[2.15rem] font-semibold leading-[1.05] tracking-[-0.03em] text-balance text-foreground sm:text-[3.3rem] lg:text-[3.75rem]">
            The Camber Media identity
          </h1>
          <p className="mt-8 max-w-2xl text-[17px] leading-[1.75] text-pretty text-muted">
            A reference for the logo, typography, and color that define Camber.
            Editorial at heart: broadsheet structure, serif authority, and one
            olive accent for growth.
          </p>
          <p className="mt-10 inline-flex items-center gap-2 rounded-full border border-hairline bg-background px-4 py-2 text-[10px] tracking-[0.18em] text-muted-soft uppercase">
            <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
            Confidential · Not indexed
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-12 lg:py-28">
        {/* Logo */}
        <section>
          <SectionLabel>01 · Logo</SectionLabel>
          <h2 className="mt-4 font-heading text-4xl font-semibold tracking-[-0.025em] text-balance sm:text-5xl">
            The mark
          </h2>

          <div className="mt-14 grid gap-px border border-hairline bg-hairline sm:grid-cols-2">
            <div className="flex flex-col items-center justify-center gap-6 bg-background py-16">
              <Logo asLink={false} size="lg" />
              <p className="text-[10px] tracking-[0.22em] text-muted-soft uppercase">
                On bone
              </p>
            </div>
            <div className="flex flex-col items-center justify-center gap-6 bg-dark py-16">
              <Logo asLink={false} size="lg" inverted />
              <p className="text-[10px] tracking-[0.22em] text-white/40 uppercase">
                On ink
              </p>
            </div>
          </div>

          <div className={`mt-px flex items-center justify-center py-10 ${panelClassName}`}>
            <Logo asLink={false} size="md" showWordmark />
          </div>

          <div className="mt-10 grid gap-8 border-l border-hairline pl-7 sm:grid-cols-2">
            <p className="font-body text-[16px] leading-[1.8] text-pretty text-muted">
              The mark is a double-stroke serif{" "}
              <span className="text-foreground">C</span>, with a heavier outer
              curve shadowed by a finer inner line. The nested crescent nods to{" "}
              <span className="italic">camber</span>, the subtle curve that
              generates lift. It reads as motion and ascent without a literal
              chart or arrow.
            </p>
            <p className="font-body text-[16px] leading-[1.8] text-pretty text-muted">
              Sharp, elongated serifs give the letterform an editorial,
              high-end character that aligns Camber with premium publishing
              rather than ad-tech. Protect the mark with clear space, never
              recolor it outside the palette, and pair it with the Cormorant
              wordmark only in the approved lockup.
            </p>
          </div>
        </section>

        <SectionRule className="my-16 lg:my-20" />

        {/* Typography */}
        <section>
          <SectionLabel>02 · Typography</SectionLabel>
          <h2 className="mt-4 font-heading text-4xl font-semibold tracking-[-0.025em] text-balance sm:text-5xl">
            Four voices, one register
          </h2>
          <p className="mt-4 max-w-2xl font-body text-[15px] leading-relaxed text-muted">
            A serif-led system creates editorial credibility; a single sans
            keeps the interface quiet. Each typeface has one job.
          </p>

          <div className="mt-14 grid gap-px border border-hairline bg-hairline">
            {typefaces.map((face) => (
              <div
                key={face.name}
                className="group relative grid gap-6 overflow-hidden bg-background p-8 transition-colors duration-300 hover:bg-surface lg:grid-cols-[1fr_1.1fr] lg:gap-12 lg:p-10"
              >
                <span
                  className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-accent transition-transform duration-300 ease-out group-hover:scale-x-100"
                  aria-hidden
                />
                <div>
                  <div className="flex items-baseline justify-between gap-4">
                    <p className="font-heading text-xl font-semibold tracking-[-0.01em]">
                      {face.name}
                    </p>
                    <p className="text-[10px] tracking-[0.2em] text-muted-soft uppercase">
                      {face.role}
                    </p>
                  </div>
                  <p
                    className={`mt-6 text-foreground ${face.className} ${face.sampleClass}`}
                  >
                    {face.sample}
                  </p>
                </div>
                <p className="font-body text-[15px] leading-[1.8] text-pretty text-muted lg:border-l lg:border-hairline lg:pl-12">
                  {face.rationale}
                </p>
              </div>
            ))}
          </div>
        </section>

        <SectionRule className="my-16 lg:my-20" />

        {/* Color */}
        <section>
          <SectionLabel>03 · Color</SectionLabel>
          <h2 className="mt-4 font-heading text-4xl font-semibold tracking-[-0.025em] text-balance sm:text-5xl">
            A warm neutral, one accent
          </h2>
          <p className="mt-4 max-w-2xl font-body text-[15px] leading-relaxed text-muted">
            The palette sits on a warm bone-and-ink foundation that feels like
            paper. Olive is the only accent. Restraint is what makes it read as
            growth, not decoration.
          </p>

          <div className="mt-14 space-y-10">
            {colorGroups.map((group) => (
              <div key={group.title}>
                <p className="text-[10px] tracking-[0.24em] text-muted-soft uppercase">
                  {group.title}
                </p>
                <div className="mt-5 grid gap-px border border-hairline bg-hairline sm:grid-cols-3">
                  {colorsByBrightness(group.colors).map((color) => (
                    <div key={color.token + color.name} className="bg-background p-5">
                      <div
                        className="h-24 w-full"
                        style={{
                          backgroundColor: color.hex,
                          boxShadow: color.border
                            ? "inset 0 0 0 1px rgba(20,20,15,0.12)"
                            : undefined,
                        }}
                        aria-hidden
                      />
                      <div className="mt-4 flex items-baseline justify-between">
                        <p className="font-heading text-base font-semibold tracking-[-0.01em]">
                          {color.name}
                        </p>
                        <p className="font-sans text-[11px] tracking-[0.06em] text-muted-soft uppercase">
                          {color.hex}
                        </p>
                      </div>
                      <p className="mt-1 font-sans text-[10px] tracking-[0.08em] text-muted-soft">
                        {color.token}
                      </p>
                      <p className="mt-3 font-body text-[14px] leading-relaxed text-muted">
                        {color.usage}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <SectionRule className="my-16 lg:my-20" />

        {/* Hero treatment */}
        <section>
          <SectionLabel>04 · Hero treatment</SectionLabel>
          <h2 className="mt-4 font-heading text-4xl font-semibold tracking-[-0.025em] text-balance sm:text-5xl">
            Motion on the lead
          </h2>
          <p className="mt-4 max-w-2xl font-body text-[15px] leading-relaxed text-muted">
            The home hero uses animated contour lines on a wave grid. The effect
            sits behind content, fades in from the right, and respects
            reduced-motion preferences.
          </p>

          <div className="mt-14 grid gap-px border border-hairline bg-hairline lg:grid-cols-3">
            {[
              {
                title: "Contour field",
                detail:
                  "Parallel lines on a mathematical wave grid. Unlit, flat color. No 3D lighting.",
              },
              {
                title: "Panel cards",
                detail:
                  "Metrics and data panels use the Panel color (#F3F1EB) with rounded corners, hairline borders, and a soft shadow stack.",
              },
              {
                title: "Content cards",
                detail:
                  "Benefit and feature cards use opaque bone backgrounds. Never semi-transparent over the contour field.",
              },
            ].map((item) => (
              <article
                key={item.title}
                className="group relative bg-background p-8 transition-colors duration-300 hover:bg-surface lg:p-10"
              >
                <span
                  className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-accent transition-transform duration-300 ease-out group-hover:scale-x-100"
                  aria-hidden
                />
                <p className="font-heading text-lg font-semibold tracking-[-0.01em]">
                  {item.title}
                </p>
                <p className="mt-3 font-body text-[15px] leading-[1.75] text-muted">
                  {item.detail}
                </p>
              </article>
            ))}
          </div>
        </section>

        <div className="mt-16 border-t border-hairline pt-8">
          <Link
            href="/"
            className="group inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.14em] text-muted uppercase transition-colors hover:text-foreground"
          >
            <span
              className="transition-transform group-hover:-translate-x-1"
              aria-hidden
            >
              ←
            </span>
            <span className="border-b border-rule pb-0.5">Back to home</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
