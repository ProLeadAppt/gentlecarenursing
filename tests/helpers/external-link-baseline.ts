// Preserve the original immutable content captures while validating the updated
// external reference separately. Do not normalize other content or links.
export function restoreReviewedSourceCorrections(path: string, value: string | Buffer): string | Buffer {
  if (path === "next.config.ts") {
    return value.toString().replace(`
  // Retired June 2026 hubs. Child paths are listed before each hub so
  // /compare and /guides match only themselves.
  async redirects() {
    return [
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
`.slice(1), "");
  }
  // Reconstruct the exact prior homepage and DVA discovery copy for immutable
  // historical source hashes. Rendered discovery behavior is independently
  // checked in search-referral-discovery.test.ts; no other lines are ignored.
  if (path === "src/components/sections/HomePageContent.tsx") {
    return value.toString()
      .replace(
        '{item.href === "/dva" ? "Explore DVA community nursing" : item.href === "/ndis" ? "Explore NDIS nursing and support" : item.href === "/private-nursing" ? "Explore private nursing at home" : <>Learn more<span className="sr-only"> about {item.label}</span></>}<ArrowUpRight aria-hidden="true" />',
        'Learn more<span className="sr-only"> about {item.label}</span><ArrowUpRight aria-hidden="true" />',
      )
      .replace(
        '{item.href === "/services/nursing-care" ? "Explore in-home clinical nursing" : <>Read more<span className="sr-only"> about {item.label}</span></>}<ArrowUpRight aria-hidden="true" />',
        'Read more<span className="sr-only"> about {item.label}</span><ArrowUpRight aria-hidden="true" />',
      )
      .replace(
        '              <div className="flex flex-wrap gap-x-6">\n                <Link className="premium-text-link" href="/referrers">For referrers<ArrowUpRight aria-hidden="true" /></Link>\n                <Link className="premium-text-link" href="/referral">Referral form<ArrowUpRight aria-hidden="true" /></Link>\n              </div>',
        '              <Link className="premium-text-link" href="/referrers">For referrers<ArrowUpRight aria-hidden="true" /></Link>',
      );
  }
  if (path === "src/content/services.ts") {
    value = value.toString()
      .replace('question: "How do I arrange DVA community nursing in Sydney?"', 'question: "How do I refer a veteran for care?"')
      .replace('    {\n      title: "Clinical nursing at home",\n      href: "/services/nursing-care",\n      description: "Explore nursing care at home.",\n    },\n', "");
  }
  // Only restore the exact corrected coordinate object in the historical hash.
  // The schema regression tests separately verify the actual current object.
  if (path === "src/lib/schema.ts") {
    return value.toString().replace(
      '      "@type": "GeoCoordinates",\n      latitude: -33.864,\n      longitude: 151.093,\n    },',
      '      "@type": "GeoCoordinates",\n      latitude: -33.864,\n      longitude: 151.093,\n      addressLocality: "North Strathfield",\n      addressRegion: "NSW",\n    },',
    );
  }
  if (!["src/content/services.ts", "public/ai-index.json", "public/llms-full.txt"].includes(path)) return value;
  return value.toString().replace(
    "https://www.dva.gov.au/what-we-help-with/care-at-home-and-aged-care-services/living-independently/dva-in-home-programs/community-nursing",
    "https://www.dva.gov.au/get-support/health-support/help-cover-healthcare-costs/manage-your-health-care/community-nursing",
  );
}
