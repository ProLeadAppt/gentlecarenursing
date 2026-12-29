import { DvaHubPage } from "@/components/sections/DvaHubPage";
import "../services/premium-care.css";
import "./dva-pages.css";
import { createMetadata } from "@/lib/metadata";
import { INTEGRATIONS } from "@/config/integrations";
import { DVA_HUB_DESCRIPTION, DVA_HUB_TITLE } from "@/content/dva-pages";

export const metadata = createMetadata({
  title: DVA_HUB_TITLE,
  description: DVA_HUB_DESCRIPTION,
  canonical: `${INTEGRATIONS.siteUrl}/dva`,
  openGraph: {
    images: [{ url: "/images/og/dva.png", width: 1200, height: 630, alt: "DVA & Community Nursing | Gentle Care Nursing Services" }],
  },
});

export default function DVAPage() {
  return <DvaHubPage />;
}
