import { PremiumCommunityNursing } from "@/components/sections/PremiumCommunityNursing";
import "../services/premium-care.css";
import { INTEGRATIONS } from "@/config/integrations";
import { createMetadata } from "@/lib/metadata";

const title = "Community Nursing Sydney | Nurses at Home | Gentle Care";
const description =
  "Community nursing at home across Sydney for NDIS, DVA and aged care clients. See how care works and how to start.";

export const metadata = {
  ...createMetadata({
    title,
    description,
    canonical: `${INTEGRATIONS.siteUrl}/community-nursing`,
  }),
  title: { absolute: title },
};

export default function CommunityNursingPage() {
  return <PremiumCommunityNursing />;
}
