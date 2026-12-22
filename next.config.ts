import type { NextConfig } from "next";

const nextConfig = {
  serverExternalPackages: ["@electric-sql/pglite"],
  // The local fallback database builds its tables from these files at runtime.
  outputFileTracingIncludes: {
    "/api/quote": ["./migrations/**"],
  },
  agentRules: false,
  // One official address: the old Vercel address forwards to the domain (previews have other hosts and are not affected).
  async redirects() {
    return [
      {
        source: "/:path((?!api/).*)",
        has: [{ type: "host", value: "gkiokaconstructiongr.vercel.app" }],
        destination: "https://www.gjokaconstruction.gr/:path",
        permanent: true,
      },
      { source: "/erga/mpania-mikrotsimento", destination: "/erga/mpania-xtistes-kataskeves", permanent: true },
    ];
  },
  // Pictures rarely change, so a returning visitor does not download them again within the day.
  async headers() {
    return [
      {
        source: "/:folder(backdrop|depth|room3d|photos|images)/:file*",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }],
      },
    ];
  },
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [60, 75],
    deviceSizes: [390, 640, 750, 828, 1080, 1200, 1920],
    imageSizes: [64, 96, 128, 256, 384],
    minimumCacheTTL: 60 * 60 * 24 * 30,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
} satisfies NextConfig & { agentRules?: boolean };

export default nextConfig;
