import type { NextConfig } from "next";

const isPages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  output: "export",
  basePath: isPages ? "/ai-systems-tours" : "",
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
