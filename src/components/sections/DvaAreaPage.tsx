import "../../app/services/premium-care.css";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { FormModalTrigger } from "@/components/ui/FormModalTrigger";
import { SITE } from "@/lib/constants";
import { DVA_AREA_PAGES, DVA_COMMUNITY_NURSING_URL, DVA_PANEL_URL, type RewrittenDvaAreaSlug } from "@/content/dva-pages";
import { AreaSiblingServices } from "@/components/sections/AreaSiblingServices";
import { getRegionBySlug } from "@/content/service-regions";

function PanelLink() {
  return (
    <a className="dva-inline" href={DVA_PANEL_URL} rel="noopener noreferrer" target="_blank">
      DVA Panel of Community Nursing providers
    </a>
  );
}

function ReferralSentence({ slug }: { slug: RewrittenDvaAreaSlug }) {
  if (slug === "north-shore") {
    return (
      <p className="dva-copy">
        Ask your GP for a written referral. If you are in hospital, a treating doctor, a hospital discharge planner or a nurse practitioner can write one. Send the written referral to us through our{" "}
        <Link className="dva-inline" href="/referral">referral page</Link>, or call 1300 004 267.
      </p>
    );
  }
  if (slug === "inner-west") {
    return (
      <>
        <p className="dva-copy">
          Your GP can write a referral. A treating doctor in hospital, a hospital discharge planner or a nurse practitioner can also write one. The referral must be in writing.
        </p>
        <p className="dva-copy">
          You can send it through our <Link className="dva-inline" href="/referral">referral page</Link> or call 1300 004 267. Please name the suburb where care is needed.
        </p>
      </>
    );
  }
  return (
    <ol className="dva-steps">
      <li>Ask your GP for a written referral. A GP referral lasts 12 months.</li>
      <li>If the person is in hospital, a treating doctor, a hospital discharge planner or a nurse practitioner can write the referral. These referrals last 6 weeks.</li>
      <li>
        Send the written referral through our <Link className="dva-inline" href="/referral">referral page</Link>, or call 1300 004 267. Please include the suburb.
      </li>
    </ol>
  );
}

function FaqAnswer({ slug, id, answer }: { slug: RewrittenDvaAreaSlug; id: string; answer: string }) {
  if (slug === "north-shore" && id === "dva-lns-eligibility") {
    return (
      <p>
        See <Link className="dva-inline" href="/dva">who may be eligible and how to get a DVA referral</Link>.
      </p>
    );
  }
  if ((slug === "hunters-hill-and-surrounds" && id === "dva-hh-guide") || (slug === "inner-west" && id === "dva-iw-cards")) {
    return (
      <p>
        On our <Link className="dva-inline" href="/dva">DVA community nursing</Link> page.
      </p>
    );
  }
  return <p>{answer}</p>;
}

export function DvaAreaPage({ slug }: { slug: RewrittenDvaAreaSlug }) {
  const page = DVA_AREA_PAGES[slug];
  const regionName = getRegionBySlug(slug)?.region ?? slug;
  const suburbLine = `${page.suburbs.slice(0, -1).join(", ")} and ${page.suburbs[page.suburbs.length - 1]}.`;

  return (
    <div className="premium-care premium-dva">
      <section className="care-hero care-section" aria-labelledby="dva-area-title">
        <div className="care-wrap">
          <Breadcrumbs
            includeSchema={false}
            items={[
              { label: "Home", href: "/" },
              { label: "Services", href: "/services" },
              { label: "DVA Community Nursing", href: "/dva" },
              { label: page.h1.replace("DVA Community Nursing Across ", "").replace("DVA Community Nursing in ", "") },
            ]}
            className="care-breadcrumbs"
          />
          <h1 id="dva-area-title">{page.h1}</h1>
          {page.intro.map((paragraph, index) => (
            <p className="care-lead" key={paragraph}>
              {index === page.intro.length - 1 ? (
                <>
                  Gentle Care Nursing Services is a DVA Contracted Community Nursing Provider. We are listed on the <PanelLink /> for ACT and NSW (list updated November 2026).
                </>
              ) : (
                paragraph
              )}
            </p>
          ))}
          <div className="care-actions">
            <FormModalTrigger formType="contact" size="xl" variant="primary" className="care-button">
              Request Care
              <ArrowRight aria-hidden="true" />
            </FormModalTrigger>
            <a className="care-button care-button-secondary" href={SITE.phoneHref}>
              Call {SITE.phone}
            </a>
          </div>
        </div>
      </section>

      <section className="care-section" aria-labelledby="dva-area-suburbs">
        <div className="care-wrap">
          <h2 id="dva-area-suburbs">{page.suburbsHeading}</h2>
          <p className="dva-copy">{suburbLine}</p>
          <p className="dva-copy">{page.suburbsNote}</p>
        </div>
      </section>

      <section className="care-section care-cream" aria-labelledby="dva-area-eligible">
        <div className="care-wrap">
          <h2 id="dva-area-eligible">Who may be eligible?</h2>
          <p className="dva-copy">{page.eligibility}</p>
          {page.eligibilityLinks ? (
            <p className="dva-copy">
              Read more on our <Link className="dva-inline" href="/dva">DVA community nursing</Link> page, or on the{" "}
              <a className="dva-inline" href={DVA_COMMUNITY_NURSING_URL} rel="noopener noreferrer" target="_blank">
                DVA Community Nursing page
              </a>
              .
            </p>
          ) : null}
        </div>
      </section>

      <section className="care-section" aria-labelledby="dva-area-referral">
        <div className="care-wrap">
          <h2 id="dva-area-referral">{page.referralHeading}</h2>
          <ReferralSentence slug={slug} />
        </div>
      </section>

      <section className="care-section care-sage" aria-labelledby="dva-area-care">
        <div className="care-wrap">
          <h2 id="dva-area-care">What care can be included?</h2>
          <p className="dva-copy">{page.care}</p>
          {page.careLinks ? (
            <p className="dva-copy">
              See <Link className="dva-inline" href="/services/personal-care">personal care at home</Link> and{" "}
              <Link className="dva-inline" href="/services/nursing-care">nursing care at home</Link>.
            </p>
          ) : null}
        </div>
      </section>

      <section className="care-section" aria-labelledby="dva-area-faq">
        <div className="care-wrap">
          <h2 id="dva-area-faq">{page.faqHeading}</h2>
          <div className="dva-faq">
            {page.faqs.map((faq) => (
              <div key={faq.id}>
                <h3>{faq.question}</h3>
                <FaqAnswer slug={slug} id={faq.id} answer={faq.answer} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="care-section care-cream" aria-labelledby="dva-area-related">
        <div className="care-wrap">
          <h2 id="dva-area-related">Related pages</h2>
          <ul className="dva-links">
            {page.related.map((link) => (
              <li key={link.href}>
                <Link className="care-text-link" href={link.href}>
                  {link.label}
                  <ArrowRight aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <AreaSiblingServices
        serviceSlug="dva-community-nursing"
        regionSlug={slug}
        regionName={regionName}
        variant="dva"
      />
    </div>
  );
}
