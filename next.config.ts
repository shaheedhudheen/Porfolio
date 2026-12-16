import type { NextConfig } from "next";

const isPagesExport = process.env.GITHUB_PAGES === "true";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  /** Uses static export (`out/`) for GitHub Pages and standalone bundle otherwise. */
  output: isPagesExport ? "export" : "standalone",
  ...(isPagesExport && basePath ? { basePath } : {}),
  ...(isPagesExport ? { images: { unoptimized: true } } : {}),
  reactStrictMode: true,
};

export default nextConfig;
