import { PremiumFundingCare } from "@/components/sections/PremiumFundingCare";
import "../services/premium-care.css";
import "../premium-funding.css";
import { createMetadata } from "@/lib/metadata";
import { INTEGRATIONS } from "@/config/integrations";

export const metadata = createMetadata({
  title: { absolute: "DVA Community Nursing Sydney | Gentle Care Nursing" },
  description:
    "DVA contracted community nursing in Sydney for eligible Veteran Card holders with a referral. Home nursing, wound care and post-hospital support at home.",
  canonical: `${INTEGRATIONS.siteUrl}/dva`,
  openGraph: {
    images: [{ url: "/images/og/dva.png", width: 1200, height: 630, alt: "DVA & Community Nursing | Gentle Care Nursing Services" }],
  },
});

export default function DVAPage() {
  return <PremiumFundingCare pathway="dva" />;
}
