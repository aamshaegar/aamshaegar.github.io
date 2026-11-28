import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

// User page (aamshaegar.github.io): served from the domain root, so no basePath.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
};

export default createNextIntlPlugin("./i18n/request.ts")(nextConfig);
