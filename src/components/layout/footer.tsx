import Image from "next/image";
import Link from "next/link";
import { site } from "@/content";

const { footer } = site;

export function Footer() {
  return (
    <footer className="border-t border-rule bg-dark text-white">
      <div className="mx-auto max-w-6xl px-6 py-16 lg:px-10 lg:py-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="inline-flex shrink-0">
              <Image
                src="/camber-row.png"
                alt={site.logoAlt}
                width={731}
                height={311}
                className="h-9 w-auto brightness-0 invert sm:h-10"
              />
            </Link>
            <p className="font-body mt-6 max-w-xs text-[15px] leading-[1.8] text-white/55">
              {footer.tagline}
            </p>
          </div>

          {footer.columns.map((column) => (
            <div key={column.heading}>
              <p className="font-mono text-[10px] tracking-[0.2em] text-white/40 uppercase">
                {column.heading}
              </p>
              <ul className="mt-5 space-y-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/70 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-white/10 pt-8 font-mono text-[11px] tracking-[0.06em] text-white/40 uppercase sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {footer.copyrightSuffix}
          </p>
          <p>{footer.note}</p>
        </div>
      </div>
    </footer>
  );
}
