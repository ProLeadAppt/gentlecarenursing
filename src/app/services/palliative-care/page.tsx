import { PremiumSupportCare } from "@/components/sections/PremiumSupportCare";
import "../premium-care.css";
import { INTEGRATIONS } from "@/config/integrations";
import { createMetadata } from "@/lib/metadata";

const canonical = `${INTEGRATIONS.siteUrl}/services/palliative-care`;

export const metadata = createMetadata({
  title: "Palliative Care Sydney",
  description:
    "In-home palliative and end-of-life nursing across Sydney, with comfort, symptom support and family support alongside specialist teams.",
  canonical,
});

export default function PalliativeCarePage() {
  return <PremiumSupportCare service="palliative-care" />;
}

