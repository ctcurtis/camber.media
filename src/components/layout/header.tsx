import Image from "next/image";
import Link from "next/link";
import { STRATEGY_CALL_URL } from "@/lib/booking";
import { site } from "@/content";

export function Header() {
  return (
    <header className="header-solid sticky top-0 isolate z-[100] border-b border-hairline">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-4 lg:px-12">
        <Link href="/" className="inline-flex shrink-0">
          <Image
            src="/camber-row.png"
            alt={site.logoAlt}
            width={731}
            height={311}
            priority
            className="h-9 w-auto sm:h-10 lg:h-11"
          />
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {site.nav.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="rounded-full px-4 py-2 text-[13px] font-medium text-muted transition-colors hover:bg-surface hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href={STRATEGY_CALL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-[13px] font-semibold text-background transition-transform hover:-translate-y-0.5"
          >
            {site.headerCta}
            <span
              className="transition-transform group-hover:translate-x-0.5"
              aria-hidden
            >
              →
            </span>
          </Link>
        </div>
      </div>
    </header>
  );
}
