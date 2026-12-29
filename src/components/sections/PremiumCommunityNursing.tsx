import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { FormModalTrigger } from "@/components/ui/FormModalTrigger";
import { ServiceCtaWithModal } from "./ServiceCtaWithModal";
import { NursingAnswerBlock } from "./NursingAnswerBlock";
import { AREAS_CONTENT } from "@/content/areas-content";
import { CTA_LINKS } from "@/lib/constants";
import { getBreadcrumbListSchema, getFaqSchema, getServiceSchema } from "@/lib/schema";

/**
 * Quotable plain-language answer for "What is community nursing?"
 * Kept between 40 and 60 words for AI Overviews and People Also Ask.
 */
export const COMMUNITY_NURSING_ANSWER =
  "Community nursing is nursing care in a person's home or local community, rather than on a hospital ward. A nurse visits to support day to day health needs and personal routines. Families, participants, and referrers can ask Gentle Care about community nursing across Sydney. What is arranged depends on needs, funding, and current availability.";

export const COMMUNITY_NURSING_FAQS = [
  {
    id: "community-who-pays",
    question: "Who pays for community nursing?",
    answer:
      "Who pays depends on the person's situation. Community nursing may be paid through NDIS, DVA, or aged care funding when the person is eligible and the program allows it. It may also be paid privately. Gentle Care does not approve funding. Contact us if you want help finding the right page, then confirm the rules with the program that funds the care.",
  },
  {
    id: "community-referral",
    question: "Do I need a referral?",
    answer:
      "You can contact Gentle Care to ask about care before you have a referral. Some programs, including DVA community nursing, may need a referral or a form from a GP or treating team before visits can be arranged. We will say what is needed for your enquiry. Care is not arranged until the right information is in place.",
  },
  {
    id: "community-start",
    question: "How fast can care start?",
    answer:
      "There is no fixed start time. It depends on the suburb, the care needed, funding checks, and whether a suitable nurse is available. Send an enquiry with those details and the team will review it and contact you. Gentle Care cannot promise a start date.",
  },
] as const;

const FUNDING_PATHS = [
  {
    href: "/ndis",
    title: "NDIS",
    description:
      "In-home nursing and support for participants, when the plan includes it. Plan approval sits with the NDIA.",
    link: "NDIS nursing services",
  },
  {
    href: "/dva",
    title: "DVA",
    description:
      "Community nursing for eligible veterans and families, subject to DVA eligibility and clinical assessment.",
    link: "DVA community nursing",
  },
  {
    href: "/aged-care",
    title: "Aged care at home",
    description:
      "Nursing and personal care for older people using aged care funding. What is included depends on the person's assessment.",
    link: "Aged care at home",
  },
] as const;

const STEPS = [
  {
    title: "Send an enquiry or referral",
    description:
      "Tell us the suburb, the support needed, and any funding you already know about.",
  },
  {
    title: "We review the enquiry",
    description:
      "The team reads what you send and contacts you. Suitability depends on the care needed and whether a nurse is available.",
  },
  {
    title: "Care is confirmed before it starts",
    description:
      "If Gentle Care can help, we confirm the plan with you before visits start.",
  },
] as const;

const SERVICE_DESCRIPTION =
  "Community nursing at home across Sydney for NDIS, DVA and aged care clients. See how care works and how to start.";

export function PremiumCommunityNursing() {
  const schemas = [
    getBreadcrumbListSchema([
      { name: "Home", item: "/" },
      { name: "Community nursing", item: "/community-nursing" },
    ]),
    getServiceSchema({
      name: "Community Nursing in Sydney",
      description: SERVICE_DESCRIPTION,
      url: "/community-nursing",
      areaServed: [
        { "@type": "City", name: "Sydney", containedInPlace: { "@type": "State", name: "New South Wales" } },
        ...AREAS_CONTENT.map((area) => ({ "@type": "AdministrativeArea", name: area.region })),
      ],
    }),
    getFaqSchema(COMMUNITY_NURSING_FAQS.map((item) => ({ question: item.question, answer: item.answer }))),
  ];

  return (
    <div className="premium-care">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }} />
      <section className="care-hero care-section" aria-labelledby="community-nursing-title">
        <div className="care-wrap">
          <Breadcrumbs
            includeSchema={false}
            items={[{ label: "Home", href: "/" }, { label: "Community nursing" }]}
            className="care-breadcrumbs"
          />
          <div className="care-hero-grid">
            <div>
              <p className="care-eyebrow">Nurses at home</p>
              <h1 id="community-nursing-title">Community Nursing in Sydney</h1>
              <p className="care-lead">{COMMUNITY_NURSING_ANSWER}</p>
              <div className="care-actions">
                <FormModalTrigger formType="contact" size="xl" variant="primary" className="care-button">
                  {CTA_LINKS.requestCare.label}
                  <ArrowRight aria-hidden="true" />
                </FormModalTrigger>
                <FormModalTrigger formType="contact" size="xl" variant="outline" className="care-button care-button-secondary">
                  {CTA_LINKS.contact.label}
                </FormModalTrigger>
              </div>
            </div>
            <nav className="care-page-guide" aria-label="On this page">
              <a href="#community-who"><span>Who it is for</span><ArrowRight aria-hidden="true" /></a>
              <a href="#community-funding"><span>Funding paths</span><ArrowRight aria-hidden="true" /></a>
              <a href="#community-regions"><span>Sydney regions</span><ArrowRight aria-hidden="true" /></a>
              <a href="#community-steps"><span>How it works</span><ArrowRight aria-hidden="true" /></a>
              <a href="#community-questions"><span>Questions people ask</span><ArrowRight aria-hidden="true" /></a>
            </nav>
          </div>
        </div>
      </section>

      <section id="community-who" className="care-section" aria-labelledby="community-who-title">
        <div className="care-wrap care-split">
          <div>
            <p className="care-eyebrow">Who it is for</p>
            <h2 id="community-who-title">People who need a nurse at home</h2>
            <p className="care-intro">
              Community nursing is for the person receiving care, and for the family or referrer arranging it. Gentle Care talks through the enquiry first. We do not decide eligibility.
            </p>
          </div>
          <ul role="list" className="care-audiences">
            <li><span aria-hidden="true">✓</span>People who need nursing or personal care at home</li>
            <li><span aria-hidden="true">✓</span>Families arranging care for someone they support</li>
            <li><span aria-hidden="true">✓</span>NDIS participants, where the plan includes this support</li>
            <li><span aria-hidden="true">✓</span>Eligible veterans looking at DVA community nursing</li>
            <li><span aria-hidden="true">✓</span>Older people arranging aged care at home</li>
            <li><span aria-hidden="true">✓</span>Support coordinators, GPs, and discharge planners making an enquiry</li>
          </ul>
        </div>
      </section>

      <section className="care-section" aria-labelledby="community-private-nursing-title">
        <div className="care-wrap">
          <p className="care-eyebrow">Private care</p>
          <div className="care-section-head">
            <h2 id="community-private-nursing-title">Private nursing at home</h2>
            <p>Some people arrange nursing at home privately, rather than through NDIS, DVA or aged care funding. Costs and availability are confirmed before care is arranged.</p>
          </div>
          <Link className="care-text-link" href="/private-nursing">
            private nursing at home
            <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section id="community-funding" className="care-section care-sage" aria-labelledby="community-funding-title">
        <div className="care-wrap">
          <p className="care-eyebrow">How care is funded</p>
          <div className="care-section-head">
            <h2 id="community-funding-title">Three funding paths</h2>
            <p>These are the funding paths already explained on this site. The program decides eligibility. This page does not approve funding.</p>
          </div>
          <div className="care-three-columns">
            {FUNDING_PATHS.map((path) => (
              <article className="care-related" key={path.href}>
                <h3>{path.title}</h3>
                <p>{path.description}</p>
                <Link className="care-text-link" href={path.href}>
                  {path.link}
                  <ArrowRight aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <NursingAnswerBlock headingId="community-nursing-answers" variant="care" />

      <section id="community-regions" className="care-section" aria-labelledby="community-regions-title">
        <div className="care-wrap">
          <p className="care-eyebrow">Where we visit</p>
          <div className="care-section-head">
            <h2 id="community-regions-title">Community nursing in the areas we serve</h2>
            <p>Choose an area for local information. Availability still depends on the suburb and the nurse roster.</p>
          </div>
          <div className="care-feature-grid">
            {AREAS_CONTENT.map((area) => (
              <article className="care-feature" key={area.slug}>
                <h3>{area.region}</h3>
                <p>In-home nursing and care information for {area.region}.</p>
                <Link className="care-text-link" href={`/areas/${area.slug}`}>
                  {area.region} area page
                  <ArrowRight aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="community-steps" className="care-section care-cream" aria-labelledby="community-steps-title">
        <div className="care-wrap">
          <p className="care-eyebrow">How it works</p>
          <div className="care-section-head">
            <h2 id="community-steps-title">How to ask about community nursing</h2>
            <p>Three steps. None of them promise a start date or a funding decision.</p>
          </div>
          <ol role="list" className="care-steps care-three-columns">
            {STEPS.map((step, index) => (
              <li key={step.title}>
                <span className="care-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="community-questions" className="care-section" aria-labelledby="community-questions-title">
        <div className="care-wrap">
          <p className="care-eyebrow">Questions people ask</p>
          <h2 id="community-questions-title">Questions people ask</h2>
          <div className="care-three-columns">
            {COMMUNITY_NURSING_FAQS.map((item) => (
              <article key={item.id}>
                <h3 id={item.id}>{item.question}</h3>
                <p className="care-intro">{item.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <div className="care-existing-cta">
        <ServiceCtaWithModal
          title="Talk to us about community nursing"
          description="Tell us the suburb and the support needed. We will review your enquiry and contact you. No obligation."
        />
      </div>
    </div>
  );
}
