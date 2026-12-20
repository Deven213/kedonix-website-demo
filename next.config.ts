import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  // The site shows only the published selection (≤ 10 designs per series); the former full-catalogue
  // route now opens the Collection Explorer. The query string (?collection=, ?colour=) is passed through.
  async redirects() {
    return [{ source: "/catalogue", destination: "/products", permanent: false }];
  },
  partialPrefetching: true,
  // Pages only change when the site is deployed, so they stay cached for 30 days instead of being rebuilt every 15 minutes
  // (each rebuild runs a serverless function, which is what made first visits slow).
  cacheLife: { default: { stale: 300, revalidate: 2592000, expire: 31536000 } },
  // Images are served straight from /public (already resized, see public/catalogue). The host's image optimizer has a
  // monthly allowance; once it is used up it answers new sizes with 402 and pictures stop loading.
  images: { unoptimized: true },
  async headers() {
    return [
      // browsers keep pictures for 30 days instead of re-checking each one on every visit
      { source: "/:dir(catalogue|company|sanitaryware|email)/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=604800" }] },
      { source: "/logo.png", headers: [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=604800" }] },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
