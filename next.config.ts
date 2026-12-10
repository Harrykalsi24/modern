import type { NextConfig } from "next";

const isGhPages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = isGhPages
  ? {
      output: "export",
      basePath: "/modern",
      images: { unoptimized: true },
      trailingSlash: true,
    }
  : {};

export default nextConfig;
