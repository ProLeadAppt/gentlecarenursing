import { PremiumNursingCare } from "@/components/sections/PremiumNursingCare";
import "../premium-care.css";
import { INTEGRATIONS } from "@/config/integrations";
import { createMetadata } from "@/lib/metadata";

const canonical = `${INTEGRATIONS.siteUrl}/services/nursing-care`;

export const metadata = createMetadata({
  title: { absolute: "In-Home Nursing Care Sydney | Gentle Care Nursing" },
  description:
    "How to get a nurse at home in Sydney. Experienced nurses provide wound care, medication management and health checks at home, with dignity and consistency.",
  canonical,
});

export default function NursingCarePage() {
  return <PremiumNursingCare />;
}
