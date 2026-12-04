import { PremiumSupportCare } from "@/components/sections/PremiumSupportCare";
import "../premium-care.css";
import { INTEGRATIONS } from "@/config/integrations";
import { createMetadata } from "@/lib/metadata";

const canonical = `${INTEGRATIONS.siteUrl}/services/overnight-support`;

export const metadata = createMetadata({
  title: { absolute: "Overnight Care at Home Sydney | Gentle Care Nursing" },
  description:
    "What is overnight care? Active overnight and sleepover support at home across Sydney for NDIS and aged care participants, so the whole family can rest.",
  canonical,
});

export default function OvernightSupportPage() {
  return <PremiumSupportCare service="overnight-support" />;
}
