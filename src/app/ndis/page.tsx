import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PremiumFundingCare } from "@/components/sections/PremiumFundingCare";
import "../services/premium-care.css";
import "../premium-funding.css";
import { createMetadata } from "@/lib/metadata";
import { INTEGRATIONS } from "@/config/integrations";

const title = "NDIS Nursing Services Sydney | In-Home Nursing | Gentle Care";
const description =
  "In-home NDIS nursing and support across Sydney. Find out what NDIS funding can cover and how to get started.";

export const metadata = {
  ...createMetadata({
    title,
    description,
    canonical: `${INTEGRATIONS.siteUrl}/ndis`,
    openGraph: {
      images: [{ url: "/images/og/ndis.png", width: 1200, height: 630, alt: "NDIS Nursing & Care | Gentle Care Nursing Services" }],
    },
  }),
  title: { absolute: title },
};

export default function NDISPage() {
  return (
    <>
      {ndisFundingPage()}
      <NdisNursingServicesSydney />
    </>
  );
}

function ndisFundingPage() {
  return <PremiumFundingCare pathway="ndis" />;
}

function NdisNursingServicesSydney() {
  return (
    <div className="premium-care premium-funding">
      <section className="care-section care-cream" aria-labelledby="ndis-nursing-sydney-title">
        <div className="care-wrap">
          <p className="care-eyebrow">NDIS nursing</p>
          <div className="care-section-head">
            <h2 id="ndis-nursing-sydney-title">NDIS nursing services in Sydney</h2>
            <p>In-home nursing and personal care for participants whose plans include that support.</p>
          </div>
          <h3>Can NDIS funding cover nursing at home?</h3>
          <p className="care-intro">
            NDIS funding may cover nursing at home when an approved plan includes that support. Gentle Care Nursing Services is a registered NDIS provider. Plan approval sits with the NDIA and the participant. We can talk through an enquiry. We cannot approve a plan or promise that nursing will be funded.
          </p>
          <Link className="care-text-link" href="/community-nursing">
            See community nursing in Sydney
            <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
