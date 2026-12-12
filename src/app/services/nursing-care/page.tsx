import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PremiumNursingCare } from "@/components/sections/PremiumNursingCare";
import "../premium-care.css";
import { INTEGRATIONS } from "@/config/integrations";
import { createMetadata } from "@/lib/metadata";

const title = "Nursing Care at Home Sydney | Clinical Nursing | Gentle Care";
const description =
  "Professional in-home nursing care delivered by experienced nurses. Wound care, medication management, and health monitoring with dignity and consistency across Sydney.";
const canonical = `${INTEGRATIONS.siteUrl}/services/nursing-care`;

export const metadata = {
  ...createMetadata({
    title,
    description,
    canonical,
  }),
  title: { absolute: title },
};

export default function NursingCarePage() {
  return (
    <>
      {nursingCarePage()}
      <NursingCarePathways />
    </>
  );
}

function nursingCarePage() {
  return <PremiumNursingCare />;
}

function NursingCarePathways() {
  return (
    <div className="premium-care">
      <section className="care-section care-cream" aria-labelledby="nursing-pathways-title">
        <div className="care-wrap">
          <p className="care-eyebrow">Related nursing pages</p>
          <div className="care-section-head">
            <h2 id="nursing-pathways-title">Private nursing and community nursing</h2>
            <p>Clinical nursing on this page can be arranged as private nursing, or as community nursing through NDIS, DVA, or aged care.</p>
          </div>
          <div className="care-three-columns">
            <article className="care-related">
              <h3>Private nursing</h3>
              <p>Self-funded nursing and personal care at home. Costs and availability are confirmed before care is arranged.</p>
              <Link className="care-text-link" href="/private-nursing">
                Private nursing at home
                <ArrowRight aria-hidden="true" />
              </Link>
            </article>
            <article className="care-related">
              <h3>Community nursing</h3>
              <p>Nursing at home for NDIS, DVA, and aged care enquiries, with eligibility decided by the program.</p>
              <Link className="care-text-link" href="/community-nursing">
                Community nursing in Sydney
                <ArrowRight aria-hidden="true" />
              </Link>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}
