import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const nextConfig: NextConfig = {
  // Build the whole site as plain files in `out/`, so it can be hosted on
  // GitHub Pages (see .github/workflows/deploy.yml). No server is needed.
  output: "export",
  // Build each page as its own folder (`privacy/index.html`), which GitHub
  // Pages serves reliably; `/privacy` redirects to `/privacy/`.
  trailingSlash: true,
  // GitHub Pages has no image-resizing service, so images are served as-is.
  images: { unoptimized: true },
  // Allow importing `.md`/`.mdx` files (used for editable site copy in `src/content`).
  pageExtensions: ["ts", "tsx", "js", "jsx", "md", "mdx"],
};

const withMDX = createMDX();

export default withMDX(nextConfig);
