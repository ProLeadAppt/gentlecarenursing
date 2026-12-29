import type { NextConfig } from "next";
import { OUT_OF_AREA_REDIRECTS, OUT_OF_AREA_REDIRECT_TARGET } from "./src/content/out-of-area-redirects";

const nextConfig: NextConfig = {
  // Retired June 2026 hubs. Child paths are listed before each hub so
  // /compare and /guides match only themselves.
  async redirects() {
    return [
      ...OUT_OF_AREA_REDIRECTS.map((source) => ({
        source,
        destination: OUT_OF_AREA_REDIRECT_TARGET,
        statusCode: 301 as const,
      })),
      { source: "/compare/dva-community-nursing-vs-private-nursing", destination: "/dva", statusCode: 301 },
      { source: "/compare/in-home-nursing-vs-residential-aged-care", destination: "/aged-care", statusCode: 301 },
      { source: "/compare/registered-ndis-provider-vs-non-registered", destination: "/ndis", statusCode: 301 },
      { source: "/compare/clinician-led-vs-agency-staff", destination: "/services/nursing-care", statusCode: 301 },
      { source: "/compare", destination: "/services", statusCode: 301 },
      { source: "/guides/in-home-care-after-stroke", destination: "/services/post-hospital-care", statusCode: 301 },
      { source: "/guides/in-home-care-for-dementia", destination: "/aged-care", statusCode: 301 },
      { source: "/guides/in-home-care-for-chronic-wounds", destination: "/services/nursing-care", statusCode: 301 },
      { source: "/guides/support-for-family-carers-and-burnout", destination: "/blog/tips-for-family-carers-avoiding-burnout", statusCode: 301 },
      { source: "/guides", destination: "/blog", statusCode: 301 },
      { source: "/glossary", destination: "/faq", statusCode: 301 },
      { source: "/care-finder", destination: "/contact", statusCode: 301 },
    ];
  },
  // Static Netlify rules do not cover function-rendered HTML. These four
  // baseline policies do not restrict the site's script or connection sources.
  // CSP and HSTS changes require separate integration/subdomain review.
  async headers() {
    return [{
      source: "/:path*",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "X-Frame-Options", value: "DENY" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
      ],
    }];
  },
  images: {
    // AVIF first so modern browsers get the smaller format; WebP fallback
    // covers everything else. Hero photos drop in size with AVIF.
    // The homepage hero file stays the locked lossless original. Next
    // resizes it per device. A long cache keeps that resized file warm.
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 60 * 60 * 24 * 31,
  },
};

export default nextConfig;
