import type { LucideIcon } from "lucide-react";
import { BarChart3, Crosshair, ShieldCheck } from "lucide-react";
import { benefits } from "@/content";

// Icons are paired with the benefits (in order) from `src/content/benefits.mdx`.
const icons: LucideIcon[] = [Crosshair, BarChart3, ShieldCheck];

export function HeroBenefits() {
  return (
    <section className="border-t border-rule bg-background">
      <div className="mx-auto max-w-7xl px-6 py-14 lg:px-12 lg:py-16">
        <ul className="grid place-items-center sm:grid-cols-3 sm:place-items-stretch">
          {benefits.items.map(({ title, description }, index) => {
            const Icon = icons[index] ?? icons[icons.length - 1];
            return (
            <li
              key={title}
              className={`flex w-full max-w-sm flex-col items-center py-8 text-center sm:max-w-none sm:px-10 sm:py-2 lg:px-12 ${
                index > 0 ? "border-t border-rule sm:border-t-0 sm:border-l" : ""
              }`}
            >
              <span
                className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-hairline bg-surface/80 text-accent"
                aria-hidden
              >
                <Icon className="h-6 w-6" strokeWidth={1.5} />
              </span>
              <p className="mt-5 w-full font-heading text-base font-semibold tracking-[-0.01em] text-foreground sm:text-[17px]">
                {title}
              </p>
              <p className="mx-auto mt-2 max-w-[16rem] text-[13px] leading-relaxed text-pretty text-muted sm:text-sm">
                {description}
              </p>
            </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
