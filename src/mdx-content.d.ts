// Ambient types for importing `.mdx` files as modules.
// Our content files under `src/content` expose their editable copy through a
// named `content` export. It is typed as `unknown` here and given a precise
// type where it is consumed (see `src/content/index.ts`).
declare module "*.mdx" {
  import type { MDXProps } from "mdx/types";

  export const content: unknown;
  const MDXComponent: (props: MDXProps) => JSX.Element;
  export default MDXComponent;
}
