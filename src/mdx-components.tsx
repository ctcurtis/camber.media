import type { MDXComponents } from "mdx/types";

// Required by @next/mdx for the App Router. Content files in `src/content`
// only export structured data (they don't render markdown directly), so no
// element overrides are needed here.
export function useMDXComponents(components: MDXComponents): MDXComponents {
  return components;
}
