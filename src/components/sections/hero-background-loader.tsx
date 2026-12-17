"use client";

import dynamic from "next/dynamic";

// Defer the entire three.js scene into its own client-only chunk. It's purely
// decorative (aria-hidden) and fades itself in when ready, so keeping it out of
// the initial bundle shrinks first-load JS and speeds up hydration.
const HeroBackground = dynamic(
  () => import("./hero-background").then((m) => m.HeroBackground),
  { ssr: false },
);

export function HeroBackgroundLoader() {
  return <HeroBackground />;
}
