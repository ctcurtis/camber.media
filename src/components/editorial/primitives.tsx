import type { ReactNode } from "react";

type SectionLabelProps = {
  children: ReactNode;
  className?: string;
  tone?: "default" | "light";
};

export function SectionLabel({
  children,
  className = "",
  tone = "default",
}: SectionLabelProps) {
  const color = tone === "light" ? "text-white/55" : "text-muted";
  return (
    <p
      className={`inline-flex items-center gap-2.5 font-mono text-[10px] font-medium tracking-[0.28em] uppercase ${color} ${className}`}
    >
      <span className="h-px w-6 bg-accent" aria-hidden />
      {children}
    </p>
  );
}

type SectionRuleProps = {
  variant?: "single" | "double";
  className?: string;
};

export function SectionRule({
  variant = "single",
  className = "",
}: SectionRuleProps) {
  if (variant === "double") {
    return (
      <div className={`space-y-1 ${className}`} aria-hidden>
        <hr className="border-foreground/20" />
        <hr className="border-foreground/20" />
      </div>
    );
  }

  return <hr className={`border-hairline ${className}`} aria-hidden />;
}

type PullQuoteProps = {
  children: ReactNode;
  className?: string;
};

export function PullQuote({ children, className = "" }: PullQuoteProps) {
  return (
    <blockquote
      className={`border-l-2 border-accent pl-6 font-heading text-2xl font-medium leading-snug text-balance text-foreground sm:text-3xl ${className}`}
    >
      {children}
    </blockquote>
  );
}
