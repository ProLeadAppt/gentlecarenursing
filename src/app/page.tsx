import "./homepage.css";
import type { Metadata } from "next";
import { createMetadata } from "@/lib/metadata";
import { INTEGRATIONS } from "@/config/integrations";
import HomePageContent from "@/components/sections/HomePageContent";
import { HOMEPAGE_FAQS } from "@/content/homepage";
import { getFaqSchema } from "@/lib/schema";

// The title already names the brand, so it is absolute. The layout template
// would otherwise add a second "| Gentle Care Nursing Services".
const title = "Gentle Care Nursing Services | In-Home Nursing Sydney";
const description =
  "Gentle Care Nursing Services provides in-home nursing and care across Sydney for NDIS, DVA, aged care and private clients.";

export const metadata: Metadata = {
  ...createMetadata({
    title,
    description,
    canonical: `${INTEGRATIONS.siteUrl}/`,
    openGraph: {
      images: [{ url: "/images/og/home.png", width: 1200, height: 630, alt: "Gentle Care Nursing Services: personalised in-home nursing & care across Sydney" }],
    },
  }),
  title: { absolute: title },
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(getFaqSchema([...HOMEPAGE_FAQS], { dateModified: "2026-12-19" })),
        }}
      />
      <HomePageContent />
    </>
  );
}
