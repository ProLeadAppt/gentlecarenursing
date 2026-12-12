import { PremiumFundingCare } from "@/components/sections/PremiumFundingCare";
import "../services/premium-care.css";
import "../premium-funding.css";
import { createMetadata } from "@/lib/metadata";
import { INTEGRATIONS } from "@/config/integrations";

const title = "Private Nursing Sydney | Nurses at Home | Gentle Care";
const description =
  "Private nurses at home across Sydney for recovery, respite and daily care. Talk to us about costs and availability.";

export const metadata = {
  ...createMetadata({
    title,
    description,
    canonical: `${INTEGRATIONS.siteUrl}/private-nursing`,
    openGraph: {
      images: [{ url: "/images/og/private-nursing.png", width: 1200, height: 630, alt: "Private Nursing & Personal Care | Gentle Care Nursing Services" }],
    },
  }),
  title: { absolute: title },
};

export default function PrivateNursingPage() {
  return <PremiumFundingCare pathway="private-nursing" />;
}
