import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { FormModalTrigger } from "@/components/ui/FormModalTrigger";
import { SITE } from "@/lib/constants";
import { INTEGRATIONS } from "@/config/integrations";
import {
  getBreadcrumbListSchema,
  getFaqSchema,
  getServiceSchema,
} from "@/lib/schema";
import {
  DVA_AREA_LINKS,
  DVA_COMMUNITY_NURSING_URL,
  DVA_ELIGIBILITY_ROWS,
  DVA_GOLD_CARD_URL,
  DVA_HUB_ANSWER,
  DVA_HUB_FAQS,
  DVA_HUB_H1,
  DVA_PANEL_URL,
  DVA_UPDATED,
  DVA_UPDATED_LABEL,
  DVA_VHC_URL,
  DVA_WHITE_CARD_URL,
} from "@/content/dva-pages";

function PanelLink() {
  return (
    <a className="dva-inline" href={DVA_PANEL_URL} rel="noopener noreferrer" target="_blank">
      DVA Panel of Community Nursing providers
    </a>
  );
}

export function DvaHubPage() {
  const pageUrl = `${INTEGRATIONS.siteUrl}/dva`;
  const schemas = [
    getServiceSchema({
      name: "DVA Community Nursing",
      description: DVA_HUB_ANSWER,
      url: "/dva",
      dateModified: DVA_UPDATED,
      areaServed: [
        { "@type": "Place", name: "Lower North Shore" },
        { "@type": "Place", name: "Hunters Hill and surrounding areas" },
        { "@type": "Place", name: "Inner West" },
        { "@type": "Place", name: "Eastern Suburbs" },
      ],
    }),
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: DVA_HUB_H1,
      description: DVA_HUB_ANSWER,
      url: pageUrl,
      dateModified: DVA_UPDATED,
      citation: DVA_COMMUNITY_NURSING_URL,
      about: { "@id": `${INTEGRATIONS.siteUrl}/#organization` },
      isPartOf: { "@id": `${INTEGRATIONS.siteUrl}/#website` },
    },
    getFaqSchema([...DVA_HUB_FAQS], { dateModified: DVA_UPDATED }),
    getBreadcrumbListSchema([
      { name: "Home", item: "/" },
      { name: "DVA Community Nursing", item: "/dva" },
    ]),
  ];

  return (
    <div className="premium-care premium-dva">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }} />

      <section className="care-hero care-section" aria-labelledby="dva-title">
        <div className="care-wrap">
          <Breadcrumbs
            includeSchema={false}
            items={[{ label: "Home", href: "/" }, { label: "DVA Community Nursing" }]}
            className="care-breadcrumbs"
          />
          <h1 id="dva-title">{DVA_HUB_H1}</h1>
          <p className="dva-status">DVA Contracted Community Nursing Provider</p>
          <p className="care-lead">
            DVA Community Nursing is nursing and personal care at home for eligible Veteran Card holders. The Department of Veterans&apos; Affairs (DVA) funds this care.
          </p>
          <p className="care-lead">
            Gentle Care Nursing Services is a DVA Contracted Community Nursing Provider. We offer home nursing and personal care for eligible veterans in the Lower North Shore, Hunters Hill and surrounding areas, the Inner West and the Eastern Suburbs.
          </p>
          <p className="care-lead">
            Gentle Care Nursing Services is listed on the <PanelLink /> for ACT and NSW (list updated November 2026).
          </p>
          <p className="care-updated">
            Last updated <time dateTime={DVA_UPDATED}>{DVA_UPDATED_LABEL}</time>
          </p>
          <div className="care-actions">
            <FormModalTrigger formType="contact" size="xl" variant="primary" className="care-button">
              Request Care
              <ArrowRight aria-hidden="true" />
            </FormModalTrigger>
            <a className="care-button care-button-secondary" href={SITE.phoneHref}>
              Call {SITE.phone}
            </a>
          </div>
          <p className="dva-answer">{DVA_HUB_ANSWER}</p>
        </div>
      </section>

      <section className="care-section" aria-labelledby="dva-eligible-title">
        <div className="care-wrap">
          <h2 id="dva-eligible-title">Who may be eligible for DVA Community Nursing?</h2>
          <p className="dva-copy">
            DVA decides who can get this care. Having a card does not always mean you will get it. Your GP or DVA can tell you if you are eligible.
          </p>
          <div className="dva-table-wrap">
            <table className="dva-eligibility-table">
              <thead>
                <tr>
                  <th scope="col">Card</th>
                  <th scope="col">DVA name</th>
                  <th scope="col">What DVA says</th>
                </tr>
              </thead>
              <tbody>
                {DVA_ELIGIBILITY_ROWS.map((row) => (
                  <tr key={row.card}>
                    <th scope="row">{row.card}</th>
                    <td>{row.dvaName}</td>
                    <td>{row.whatDvaSays}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="dva-eligibility-cards">
              {DVA_ELIGIBILITY_ROWS.map((row) => (
                <article className="dva-eligibility-card" key={row.card}>
                  <h3>{row.card}</h3>
                  <dl>
                    <div>
                      <dt>Card</dt>
                      <dd>{row.card}</dd>
                    </div>
                    <div>
                      <dt>DVA name</dt>
                      <dd>{row.dvaName}</dd>
                    </div>
                    <div>
                      <dt>What DVA says</dt>
                      <dd>{row.whatDvaSays}</dd>
                    </div>
                  </dl>
                </article>
              ))}
            </div>
          </div>
          <p className="dva-copy">For a White Card, DVA says the provider must check eligibility with DVA before services start.</p>
          <p className="dva-copy">
            Source:{" "}
            <a className="dva-inline" href={DVA_COMMUNITY_NURSING_URL} rel="noopener noreferrer" target="_blank">
              DVA Community Nursing
            </a>
            . See also{" "}
            <a className="dva-inline" href={DVA_GOLD_CARD_URL} rel="noopener noreferrer" target="_blank">
              Veteran Card, All Conditions
            </a>{" "}
            and{" "}
            <a className="dva-inline" href={DVA_WHITE_CARD_URL} rel="noopener noreferrer" target="_blank">
              Veteran Card, Specific Conditions
            </a>
            .
          </p>
        </div>
      </section>

      <section className="care-section care-cream" aria-labelledby="dva-referral-title">
        <div className="care-wrap">
          <h2 id="dva-referral-title">How to get a referral</h2>
          <ol className="dva-steps">
            <li>Ask your GP for a written referral. A GP referral lasts 12 months.</li>
            <li>If you are in hospital, a treating doctor or a hospital discharge planner can write the referral. A nurse practitioner can also write one. These referrals last 6 weeks. After that, DVA says you need a new referral from your GP.</li>
            <li>The referral must be in writing. DVA accepts its D9389 Community Nursing Referral form, a letter or referral from the person who refers you, or a provider&apos;s own referral form.</li>
            <li>
              Send the referral to the provider you choose. You can use our{" "}
              <Link className="dva-inline" href="/referral">referral page</Link> or call 1300 004 267.
            </li>
            <li>DVA says a registered nurse then visits your home to assess your needs and give you a written care plan.</li>
          </ol>
          <p className="dva-copy">
            If you are not sure about your card, you can contact DVA or look at the <PanelLink />.
          </p>
          <p className="dva-copy">A new referral is needed if you have been out of care for over 28 days, or if you want to change providers.</p>
        </div>
      </section>

      <section className="care-section" aria-labelledby="dva-covered-title">
        <div className="care-wrap">
          <h2 id="dva-covered-title">What care can be included?</h2>
          <p className="dva-copy">DVA says Community Nursing can include help with medication, wound care, hygiene, showering and dressing, and palliative care.</p>
          <p className="dva-copy">Gentle Care Nursing Services offers:</p>
          <ul className="dva-steps">
            <li>
              Nursing at home, including help with medicines and wound care.{" "}
              <Link className="dva-inline" href="/services/nursing-care">Nursing care at home</Link>
            </li>
            <li>
              Personal care, including help with showering, washing and dressing.{" "}
              <Link className="dva-inline" href="/services/personal-care">Personal care at home</Link>
            </li>
          </ul>
          <p className="dva-copy">The care you get depends on your referral and your care plan. DVA says eligible people pay nothing for Community Nursing services funded through this program.</p>
        </div>
      </section>

      <section className="care-section care-sage" aria-labelledby="dva-vhc-title">
        <div className="care-wrap">
          <h2 id="dva-vhc-title">Is Veterans&apos; Home Care the same thing?</h2>
          <p className="dva-copy">
            No. Veterans&apos; Home Care is a separate DVA program. It can include help such as cleaning, some personal care, respite, and home and garden maintenance. DVA says Veterans&apos; Home Care is not designed for complex or high-level care needs. For long-term, higher-level personal care needs, DVA points people to Community Nursing.
          </p>
          <p className="dva-copy">
            This page is about DVA Community Nursing. Read more on the{" "}
            <a className="dva-inline" href={DVA_VHC_URL} rel="noopener noreferrer" target="_blank">
              DVA Veterans&apos; Home Care page
            </a>
            .
          </p>
        </div>
      </section>

      <section className="care-section" aria-labelledby="dva-areas-title">
        <div className="care-wrap">
          <h2 id="dva-areas-title">DVA community nursing in our areas</h2>
          <ul className="dva-links">
            {DVA_AREA_LINKS.map((link) => (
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

      <section className="care-section care-cream" aria-labelledby="dva-faq-title">
        <div className="care-wrap">
          <h2 id="dva-faq-title">Common questions about DVA Community Nursing</h2>
          <div className="dva-faq">
            {DVA_HUB_FAQS.map((faq) => (
              <div key={faq.id}>
                <h3>{faq.question}</h3>
                <p>{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="care-section" aria-labelledby="dva-ask-title">
        <div className="care-wrap">
          <h2 id="dva-ask-title">Ask about DVA Community Nursing</h2>
          <p className="dva-copy">
            Call 1300 004 267 or use our <Link className="dva-inline" href="/referral">referral page</Link>. Please do not send extra health details unless the referral form asks for them.
          </p>
        </div>
      </section>
    </div>
  );
}
