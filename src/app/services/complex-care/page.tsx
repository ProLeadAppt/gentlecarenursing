import { PremiumSupportCare } from "@/components/sections/PremiumSupportCare";
import "../premium-care.css";
import { INTEGRATIONS } from "@/config/integrations";
import { createMetadata } from "@/lib/metadata";

const canonical = `${INTEGRATIONS.siteUrl}/services/complex-care`;

export const metadata = createMetadata({
  title: "Complex Care at Home Sydney",
  description:
    "Tracheostomy care, PEG feeding, catheter management and complex wound care at home in Sydney, with experienced nurses and treating teams.",
  canonical,
});

export default function ComplexCarePage() {
  return <PremiumSupportCare service="complex-care" />;
}

