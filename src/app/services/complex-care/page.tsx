import { PremiumSupportCare } from "@/components/sections/PremiumSupportCare";
import "../premium-care.css";
import { INTEGRATIONS } from "@/config/integrations";
import { createMetadata } from "@/lib/metadata";

const canonical = `${INTEGRATIONS.siteUrl}/services/complex-care`;

const title = "Complex Care at Home Sydney | Nurses | Gentle Care";
const description =
  "Complex care at home in Sydney, including tracheostomy care, PEG feeding, catheter management and complex wounds. Call 1300 004 267.";

export const metadata = {
  ...createMetadata({
    title,
    description,
    canonical,
  }),
  title: { absolute: title },
};

export default function ComplexCarePage() {
  return <PremiumSupportCare service="complex-care" />;
}

