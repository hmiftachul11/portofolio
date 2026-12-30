import type { NextConfig } from "next";

// "/portofolio" on GitHub Pages, empty locally or on a custom domain.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const config: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  turbopack: { root: import.meta.dirname },
};

export default config;
