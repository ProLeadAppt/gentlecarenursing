import { PremiumSupportCare } from "@/components/sections/PremiumSupportCare";
import "../premium-care.css";
import { INTEGRATIONS } from "@/config/integrations";
import { createMetadata } from "@/lib/metadata";

const canonical = `${INTEGRATIONS.siteUrl}/services/personal-care`;

export const metadata = createMetadata({
  title: "Personal Care & Daily Support in Sydney",
  description:
    "Gentle, respectful help with daily living, including bathing, dressing and grooming. Personal care that puts your dignity and independence first.",
  canonical,
});

export default function PersonalCarePage() {
  return <PremiumSupportCare service="personal-care" />;
}
