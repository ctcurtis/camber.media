import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const nextConfig: NextConfig = {
  // Allow importing `.md`/`.mdx` files (used for editable site copy in `src/content`).
  pageExtensions: ["ts", "tsx", "js", "jsx", "md", "mdx"],
};

const withMDX = createMDX();

export default withMDX(nextConfig);
