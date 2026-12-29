/**
 * Service × Region landing pages.
 *
 * Source of truth for the 30 combined pages at /services/[service]/[region].
 * Service slugs and region slugs are derived from gmb-services.ts and
 * areas-served.ts so URLs and schema stay aligned with the Google Business
 * Profile. Voice rules from CLAUDE.md and Gemma's pre-launch wording audit
 * are baked in here — do not introduce "boutique", "guarantee", or
 * "since [year]" language.
 */

import { AREAS_SERVED } from "./areas-served";

export type ServiceSlug =
  | "ndis-services"
  | "dva-community-nursing"
  | "in-home-nursing-care"
  | "personal-care-daily-living"
  | "complex-care-support";

export interface ServiceRegionFaq {
  id: string;
  question: string;
  answer: string;
}

export interface ServiceDefinition {
  slug: ServiceSlug;
  /** Display title used in H1 prefixes, breadcrumbs, schema. */
  title: string;
  /** Short label used in nav-style chips and related links. */
  shortTitle: string;
  /** One-line snippet answer for AEO. Plain text, no quotes. */
  snippetAnswer: string;
  /** Single sentence used in MedicalService schema description. */
  schemaDescription: string;
  /** Service overview paragraph (300-400 words). Region token: {region}. */
  serviceOverview: string;
  /** Funding & access paragraph (~200 words). */
  fundingAndAccess: string;
  /** What's included — short bullets. */
  included: readonly string[];
  /** Service-level FAQ entries. Region token: {region}. */
  faqs: readonly ServiceRegionFaq[];
  /** Existing parent page on the site to link to (for internal linking). */
  parentHref: string;
  /** Up to two related sibling service slugs to cross-link. */
  related: readonly ServiceSlug[];
}

export interface RegionDefinition {
  slug: string;
  /** Region label used in copy and schema (matches AREAS_SERVED.region). */
  region: string;
  /** Suburbs covered (mirrors AREAS_SERVED). */
  suburbs: readonly string[];
  /** One-line position used in meta descriptions. */
  positionLine: string;
  /** Regional context paragraph (~250 words). Service token: {service}. */
  regionalContext: string;
}

export interface ServiceRegionPageData {
  serviceSlug: ServiceSlug;
  regionSlug: string;
  service: ServiceDefinition;
  region: RegionDefinition;
  /** Path beginning with /services/ */
  path: string;
  /** Full meta title. */
  metaTitle: string;
  /** Full meta description (≤ 158 chars where possible). */
  metaDescription: string;
  /** H1. */
  h1: string;
  /** Hero paragraph (150-200 words). */
  hero: string;
  /** Service overview body (rendered with region tokens replaced). */
  serviceOverview: string;
  /** Regional context body (tokens replaced). */
  regionalContext: string;
  /** Funding paragraph (tokens replaced). */
  fundingAndAccess: string;
  /** Bullets of what is included. */
  included: readonly string[];
  /** 8 FAQs (service-specific, region-tokens replaced). */
  faqs: readonly ServiceRegionFaq[];
  /** CTA heading. */
  ctaTitle: string;
  /** CTA supporting line. */
  ctaDescription: string;
  /** Eastern Suburbs DVA page only: eligibility snippet added under the intro. */
  eligibilitySnippet?: boolean;
}

// ---------------------------------------------------------------------------
// Region definitions
// ---------------------------------------------------------------------------

const REGION_OVERRIDES: Record<
  string,
  { positionLine: string; regionalContext: string }
> = {
  "Inner West": {
    positionLine:
      "Inner West communities including North Strathfield, Strathfield, Concord, Burwood, Rhodes, Five Dock, Drummoyne, Abbotsford and Balmain.",
    regionalContext:
      "The Inner West includes North Strathfield, Strathfield, Concord, Burwood, Rhodes, Five Dock, Drummoyne, Abbotsford and Balmain. Households here include older Australians ageing at home, NDIS participants, veterans asking about DVA Community Nursing, and families arranging care after a hospital stay. The office is in North Strathfield. Concord Hospital and Royal Prince Alfred Hospital are named on nearby suburb pages as local context only. Choosing {service} in the Inner West with Gentle Care means a small team that discusses needs, funding and availability before care is arranged.",
  },
  "Eastern Suburbs": {
    positionLine:
      "Eastern Suburbs including Double Bay, Edgecliff, Rose Bay, Vaucluse, Bellevue Hill, Woollahra, Paddington and Bondi Junction.",
    regionalContext:
      "The Eastern Suburbs group covers Double Bay, Edgecliff, Rose Bay, Vaucluse, Bellevue Hill, Woollahra, Paddington and Bondi Junction. People here may live in apartments or family homes and often need clear coordination with family members. Choosing {service} in the Eastern Suburbs with Gentle Care means a small team that discusses the suburb, the care requested and availability before visits are arranged.",
  },
  "Lower North Shore": {
    positionLine:
      "Lower North Shore including North Sydney, St Leonards, Neutral Bay, Mosman, Cremorne, Crows Nest, Cammeray, Kirribilli, Northbridge, Wollstonecraft, Waverton, Naremburn, Artarmon, Willoughby, Chatswood, Lane Cove and Greenwich.",
    regionalContext:
      "The Lower North Shore covers North Sydney, St Leonards, Neutral Bay, Mosman, Cremorne, Crows Nest, Cammeray, Kirribilli, Northbridge, Wollstonecraft, Waverton, Naremburn, Artarmon, Willoughby, Chatswood, Lane Cove and Greenwich. Chatswood and Mosman have suburb pages. Royal North Shore Hospital, the Mater Hospital and North Shore Private Hospital are named on those pages as local context only. Choosing {service} on the Lower North Shore with Gentle Care means a small team that discusses needs, funding and availability before care is arranged.",
  },
  "Hunters Hill and surrounding areas": {
    positionLine:
      "Hunters Hill and surrounding areas including Hunters Hill, Woolwich, Gladesville, Ryde, North Ryde and Putney.",
    regionalContext:
      "Hunters Hill and surrounding areas covers Hunters Hill, Woolwich, Gladesville, Ryde, North Ryde and Putney. An enquiry should name the suburb where visits would happen. Choosing {service} in Hunters Hill and surrounding areas with Gentle Care means a small team that confirms coverage, needs and availability before care is arranged.",
  },
};

export const REGIONS: readonly RegionDefinition[] = AREAS_SERVED.map((area) => {
  const override = REGION_OVERRIDES[area.region];
  return {
    slug: area.slug,
    region: area.region,
    suburbs: area.suburbs,
    positionLine: override?.positionLine ?? `Communities across ${area.region}.`,
    regionalContext:
      override?.regionalContext ??
      `We support {service} clients across ${area.region}, including ${area.suburbs.join(
        ", "
      )}.`,
  };
});

// ---------------------------------------------------------------------------
// Service definitions
// ---------------------------------------------------------------------------

const NDIS_SERVICE: ServiceDefinition = {
  slug: "ndis-services",
  title: "NDIS Services",
  shortTitle: "NDIS",
  snippetAnswer:
    "NDIS in-home nursing and support is clinical and personal care delivered at home for NDIS participants by a registered NDIS provider, including nursing, personal care, complex care and community participation.",
  schemaDescription:
    "Registered NDIS provider delivering in-home nursing, personal care and complex care for NDIS participants in {region}, Sydney.",
  serviceOverview:
    "Gentle Care Nursing is a registered NDIS provider delivering personalised in-home nursing and support to NDIS participants across {region}. We work with participants, families, plan managers and support coordinators to deliver care that is relationship-based, person-centred and experienced. Because we keep our caseload small, we can match participants with a consistent care team who learn routines, communication preferences and clinical needs over time, rather than rotating new staff into a household every visit. Our NDIS supports include in-home nursing from registered nurses (wound care, medication management, continence and catheter care, health monitoring), personal care for daily living tasks like showering, dressing and meals, complex care for participants with higher clinical needs, and community participation support to help people stay connected with their community and goals. Care is planned around each participant's NDIS plan, goals and stated preferences, and is delivered with respect for cultural background, family involvement and choice. We communicate clearly with support coordinators and plan managers about scheduling, progress and any clinical concerns, so plans run smoothly and reviews are well-supported. The result is quality-focused, consistent NDIS care in {region} that families and coordinators can rely on.",
  fundingAndAccess:
    "NDIS supports from Gentle Care can be accessed by Self-Managed, Plan-Managed and NDIA-Managed participants. You can refer yourself, or a support coordinator, plan manager, family member or healthcare professional can contact us on your behalf. Urgent referrals are prioritised. The first conversation is free and focuses on understanding what you need, what your plan looks like and how we might help, with no pressure to commit. Where helpful, we can review your NDIS plan with you, discuss the line items that might apply and put a service agreement in place. We support participants in {region} across Core Supports (Assistance with Daily Life) and Capacity Building line items where appropriate. If you are in the middle of a plan review or new to the scheme, we can talk through how we typically work with coordinators so you know what to expect.",
  included: [
    "In-home nursing from registered nurses",
    "Personal care and assistance with daily living",
    "Complex care, including PEG feeding and tracheostomy support",
    "Community participation and social support",
    "Coordination with support coordinators and plan managers",
    "Family communication and clear visit notes",
  ],
  faqs: [
    {
      id: "ndis-services-{slug}",
      question: "What NDIS services does Gentle Care provide in {region}?",
      answer:
        "We provide in-home nursing from registered nurses, personal care and assistance with daily living, complex care for participants with higher clinical needs, and community participation support across {region}. Care is delivered by a small experienced team and tailored to each participant's NDIS plan and goals.",
    },
    {
      id: "ndis-funding-{slug}",
      question: "How do I access NDIS funding for nursing care?",
      answer:
        "If you are an existing NDIS participant, your plan's Core Supports or Capacity Building budget may include relevant line items. Your support coordinator or plan manager can confirm this. If you are new to the NDIS or applying, we can talk you through how providers like us typically work and what to discuss with the NDIA or your Local Area Coordinator.",
    },
    {
      id: "ndis-same-worker-{slug}",
      question: "Can I request the same support worker each visit in {region}?",
      answer:
        "Wherever possible, yes. Our small caseload model is designed around consistency, so we match participants with a regular care team who get to know your routines, preferences and clinical needs. Where leave or rostering means a change is required, we work to introduce someone you have met before.",
    },
    {
      id: "ndis-response-{slug}",
      question: "What happens after I make a {region} NDIS enquiry?",
      answer:
        "We discuss your NDIS support needs and next steps with you. Urgent referrals (for example, a participant being discharged from hospital or a coordinator needing to set up support quickly) are prioritised, and we will be honest if we cannot start within your timeframe so you can keep moving.",
    },
    {
      id: "ndis-coordinators-{slug}",
      question: "Do you work with plan managers and support coordinators?",
      answer:
        "Yes. We work closely with support coordinators and plan managers across {region} and the wider Sydney area. We are happy to attend planning meetings where appropriate, share clear visit notes, and communicate proactively about scheduling, progress or clinical concerns so plans run smoothly between reviews.",
    },
    {
      id: "ndis-not-approved-{slug}",
      question: "What if I'm not approved for NDIS yet?",
      answer:
        "If you are still applying for the NDIS or waiting on a plan, we can talk through how we usually work and what services may be helpful once funding is in place. In the meantime, you can also access in-home nursing or personal care privately or through other funding streams such as DVA or Support at Home if you are eligible.",
    },
    {
      id: "ndis-complex-{slug}",
      question: "Can Gentle Care help with complex care needs in {region}?",
      answer:
        "Yes. Our nurses are experienced in complex care including PEG feeding, tracheostomy care, catheter management and complex wound care, delivered safely at home. We work alongside specialists, GPs and hospital teams to follow established care plans and escalate appropriately if anything changes.",
    },
    {
      id: "ndis-difference-{slug}",
      question: "What's the difference between Gentle Care and larger NDIS agencies?",
      answer:
        "Larger agencies often run high caseloads with rotating staff. We deliberately keep our caseload smaller so participants get more consistent, relationship-based care from an experienced team. Coordinators and families tell us this means stronger continuity, clearer communication and a calmer experience for the participant.",
    },
  ],
  parentHref: "/ndis",
  related: ["complex-care-support", "personal-care-daily-living"],
};

const DVA_SERVICE: ServiceDefinition = {
  slug: "dva-community-nursing",
  title: "DVA Community Nursing",
  shortTitle: "DVA Community Nursing",
  snippetAnswer:
    "DVA Community Nursing is in-home nursing and personal care for eligible Veteran Card holders, delivered by a DVA Contracted Community Nursing Provider and arranged through a referral from your GP or treating doctor.",
  schemaDescription:
    "DVA Contracted Community Nursing Provider delivering in-home nursing and personal care to eligible Veteran Card holders in {region}, Sydney.",
  serviceOverview:
    "Gentle Care Nursing is a DVA Contracted Community Nursing Provider, supporting eligible Veteran Card holders across {region} with clinically required nursing and personal care services at home. Our DVA Community Nursing service is delivered by registered nurses and experienced support staff, working from a referral by your GP or treating doctor and following the assessed care plan. Typical supports include wound care, medication management, continence and catheter care, ongoing health monitoring for chronic conditions, and personal care such as showering, dressing and grooming where this is part of approved care. We take time to understand each veteran's history, preferences and routines, and we work to keep the same small team involved in care wherever possible so visits feel familiar and respectful rather than transactional. Communication with families, GPs and hospital teams is a core part of how we work: we share clear notes, raise concerns early, and make sure everyone involved in a veteran's care is on the same page. Across {region}, we support veterans living independently at home, those returning from a hospital stay, and partners caring for a loved one who needs more clinical support than they can comfortably provide on their own.",
  fundingAndAccess:
    "DVA Community Nursing is accessed through a referral from a GP or treating doctor on the appropriate DVA referral form. For eligible Veteran Card holders, services are funded directly by the Department of Veterans' Affairs, and we manage claims with DVA on your behalf so there are no out-of-pocket costs for approved care. If you are not yet sure whether you or a loved one is eligible, contact us and we can talk through the typical pathway, or you can speak to DVA or your GP. Urgent post-hospital referrals are prioritised. The first conversation is free and focuses on understanding the veteran's situation, the referral details and how care can be set up safely. We can also work alongside RSL welfare officers, advocates and family members where this helps the veteran feel more supported.",
  included: [
    "Wound care and complex wound management",
    "Medication management and clinical monitoring",
    "Continence and catheter care",
    "Personal care where part of approved care",
    "Coordination with GPs, hospitals and DVA",
    "Respectful, relationship-based care for veterans and families",
  ],
  faqs: [
    {
      id: "dva-eligibility-{slug}",
      question: "Am I eligible for DVA Community Nursing in {region}?",
      answer:
        "Eligible Veteran Card holders (Gold or, in some cases, White Card) may access DVA Community Nursing where care is clinically required and approved through a referral from your GP or treating doctor. If you are unsure, contact us or DVA and we can help you understand the typical pathway.",
    },
    {
      id: "dva-entitlements-{slug}",
      question: "How do I use my DVA entitlements for nursing care?",
      answer:
        "Your GP or treating doctor completes the relevant DVA Community Nursing referral, which sets out the care required. As a DVA Contracted Community Nursing Provider, Gentle Care can then arrange visits, deliver the assessed care and manage claiming directly with DVA so there is nothing for you to invoice or chase.",
    },
    {
      id: "dva-covered-{slug}",
      question: "What's covered under my DVA support?",
      answer:
        "DVA Community Nursing typically covers clinically required nursing care such as wound management, medication support, monitoring of chronic conditions, and personal care where it is part of approved care. The exact scope depends on your individual referral and assessment by DVA.",
    },
    {
      id: "dva-approval-{slug}",
      question: "Do I need approval from DVA first?",
      answer:
        "Yes. DVA Community Nursing requires a referral from your GP or treating doctor, and DVA needs to approve the care for funding to apply. We can support you to understand the steps and start preparing once the referral is in place.",
    },
    {
      id: "dva-rsl-{slug}",
      question: "Can Gentle Care help coordinate with the RSL or family?",
      answer:
        "Yes. We're happy to work alongside RSL welfare officers, advocates, family members and other services that already support a veteran in {region}. Clear, respectful communication is part of how we deliver DVA Community Nursing.",
    },
    {
      id: "dva-gap-{slug}",
      question: "Is there a gap between my DVA entitlement and costs?",
      answer:
        "For eligible Veteran Card holders, community nursing approved under your DVA referral is fully funded by DVA, with no out-of-pocket cost for the approved care. If additional services beyond the DVA referral are wanted, we can talk through private options separately so it's transparent.",
    },
    {
      id: "dva-start-{slug}",
      question: "How quickly can I start DVA-funded care in {region}?",
      answer:
        "Once we have your referral and DVA approval, we aim to start care as soon as our roster allows. Urgent post-hospital referrals are prioritised. We will always be honest about timing so you can plan accordingly.",
    },
    {
      id: "dva-applying-{slug}",
      question: "What if I'm applying for DVA status?",
      answer:
        "If a veteran is in the process of applying for DVA recognition, we can talk through how DVA Community Nursing typically works once eligibility is confirmed. In the meantime, in-home nursing and personal care can sometimes be arranged privately or through other funding streams while the application is being assessed.",
    },
  ],
  parentHref: "/dva",
  related: ["in-home-nursing-care", "complex-care-support"],
};

const NURSING_SERVICE: ServiceDefinition = {
  slug: "in-home-nursing-care",
  title: "In-Home Nursing Care",
  shortTitle: "In-Home Nursing",
  snippetAnswer:
    "In-home nursing care is professional clinical care delivered by AHPRA-registered nurses in your own home, including wound care, medication management, health monitoring and chronic disease support.",
  schemaDescription:
    "AHPRA-registered nursing care delivered in the home in {region}, Sydney, including wound care, medication management and chronic disease support.",
  serviceOverview:
    "In-home nursing care from Gentle Care brings clinical expertise into the home for individuals and families across {region}. Our nurses are AHPRA-registered, with hands-on experience across hospital and community settings, and they deliver tailored nursing and support at home rather than rushed, transactional visits. Typical clinical care includes wound assessment and dressing, medication management (including injections where appropriate), catheter and continence care, ongoing health monitoring of blood pressure, blood sugar and other observations, and support for chronic conditions such as diabetes, heart failure and chronic respiratory disease. We also coordinate closely with GPs, specialists and hospital discharge teams so you don't have to chase information: we share clear visit notes, flag changes early and follow specialist plans carefully. The way we work is deliberately relationship-based: we keep the caseload small so a consistent nurse or small team can build trust with the person at the centre of care. That continuity matters clinically (subtle changes are noticed sooner) and it matters personally (people don't have to retell their story to a new face every visit). Across {region}, we support older Australians ageing at home, NDIS participants needing skilled nursing, veterans accessing DVA Community Nursing, and private clients who want professional nursing without entering a facility.",
  fundingAndAccess:
    "In-home nursing care can be funded through NDIS, DVA Community Nursing, Support at Home (and other aged care arrangements), private health insurance in some cases, or paid privately. You don't always need a GP referral to start a conversation: contact us and we can talk through what care you are looking for and which funding stream might apply. Where DVA is involved we'll need a referral from your GP or treating doctor. Where NDIS or Support at Home is involved we'll work with your support coordinator or care partner to put a service agreement in place. Initial consultations are free and focused on listening rather than selling. Urgent referrals are prioritised, particularly for clients being discharged from hospital in {region}.",
  included: [
    "Wound care and complex wound management",
    "Medication management and administration",
    "Catheter and continence care",
    "Health monitoring and chronic disease support",
    "Coordination with GPs, specialists and hospitals",
    "Calm, unrushed visits from registered nurses",
  ],
  faqs: [
    {
      id: "nursing-tasks-{slug}",
      question: "What nursing tasks can be done at home in {region}?",
      answer:
        "Most non-emergency nursing care can be safely delivered at home, including wound care, medication management, catheter care, injections, post-surgical monitoring, and ongoing care for chronic conditions. We tailor what we provide to each person's clinical needs, treating team's instructions and home environment.",
    },
    {
      id: "nursing-referral-{slug}",
      question: "Do I need a GP referral for nursing care?",
      answer:
        "For DVA Community Nursing you do need a referral from your GP or treating doctor. For private, NDIS or Support at Home nursing you can contact us directly to start a conversation. A discharge summary or GP letter is always helpful as it gives our nurses important clinical background.",
    },
    {
      id: "nursing-frequency-{slug}",
      question: "How often can a nurse visit in {region}?",
      answer:
        "Visit frequency is set around clinical need and what your funding allows, from a single one-off visit through to several visits per week, or daily care during recovery. We talk this through with you, your family and your treating team before starting and adjust as needs change.",
    },
    {
      id: "nursing-vs-personal-{slug}",
      question: "What's the difference between nursing care and personal care?",
      answer:
        "Nursing care is clinical work that legally must be done or supervised by a registered nurse: wound care, medication management, complex care. Personal care is help with daily living tasks like showering, dressing and meals, delivered by trained support workers. Many of our clients receive a combination of both, coordinated by our clinical team.",
    },
    {
      id: "nursing-post-hospital-{slug}",
      question: "Can nursing care help me recover after hospital?",
      answer:
        "Yes. Post-hospital nursing is one of the most common reasons people contact us. We coordinate with hospital discharge planners and your GP, set up more frequent visits in the early days, and step care down as you recover. This often reduces the risk of avoidable readmission.",
    },
    {
      id: "nursing-complex-{slug}",
      question: "Do you manage complex conditions at home?",
      answer:
        "Yes. Our nurses have experience with PEG feeding, tracheostomy care, complex wound care, palliative needs and other higher-acuity care. We only take on complex care that is clinically appropriate to deliver at home, and we always work from established specialist or GP plans with clear escalation steps.",
    },
    {
      id: "nursing-qualifications-{slug}",
      question: "What are your nurses' qualifications?",
      answer:
        "All clinical nursing care is delivered or supervised by AHPRA-registered nurses with substantial experience in Australian healthcare settings. Our team is led by a care team with strong hands-on experience in community care, aged care, disability support, and nursing services.",
    },
    {
      id: "nursing-insurance-{slug}",
      question: "Is nursing care covered by insurance or funding?",
      answer:
        "In-home nursing in {region} can be funded through NDIS, DVA Community Nursing, Support at Home and other aged care arrangements, or paid privately. Some private health insurance policies may also contribute, depending on the policy. We can talk through the typical options once we understand your situation.",
    },
  ],
  parentHref: "/services/nursing-care",
  related: ["complex-care-support", "dva-community-nursing"],
};

const PERSONAL_SERVICE: ServiceDefinition = {
  slug: "personal-care-daily-living",
  title: "Personal Care & Daily Living Assistance",
  shortTitle: "Personal Care",
  snippetAnswer:
    "Personal care and daily living assistance is respectful in-home support with bathing, dressing, grooming, toileting, meal preparation and mobility, helping people stay safely and comfortably at home.",
  schemaDescription:
    "Respectful in-home personal care and daily living assistance in {region}, Sydney, including bathing, dressing, grooming, meals and mobility support.",
  serviceOverview:
    "Personal care and daily living assistance from Gentle Care is about making everyday life at home in {region} feel safer, calmer and more dignified. We provide consistent, person-centred support with the daily tasks that matter most: showering and bathing, dressing and grooming, toileting and continence support, meal preparation and assistance, medication reminders, and gentle mobility support around the home. The way we work is deliberately relationship-based. People being supported with personal care should not be expected to retell their story to a new face every week, so we keep the caseload small and match each person with a small, regular care team that gets to know routines, preferences and the small details that protect dignity. Carers are trained to follow each person's lead: if someone likes their morning routine done a certain way, that is exactly how it is done. Family carers across {region} also tell us how much it helps to have a reliable, professional team who turn up on time, communicate clearly and treat their loved one as a whole person, not a list of tasks. Where personal care sits alongside clinical needs, our registered nurses oversee the support plan to make sure care is safe, joined-up and responsive to changes.",
  fundingAndAccess:
    "Personal care and daily living assistance can be funded through NDIS Core Supports, DVA where part of approved care, Support at Home and other aged care arrangements, or paid privately. To get started, contact us and we'll arrange a free initial conversation to understand what you or your family member is looking for. Urgent referrals (such as someone returning home from hospital in {region}) are prioritised. From there we can put a simple service agreement in place, agree a starting schedule, and introduce the carers who will be supporting you. We can also work with support coordinators, care partners, or social workers who are already involved with a household, so the people who already know your situation stay in the loop.",
  included: [
    "Showering, bathing and personal hygiene",
    "Dressing, grooming and skincare",
    "Toileting and continence support",
    "Meal preparation and assistance with eating",
    "Medication reminders and prompting",
    "Mobility support and safe transfers around the home",
  ],
  faqs: [
    {
      id: "personal-services-{slug}",
      question: "What personal care services do you offer in {region}?",
      answer:
        "We support clients in {region} with showering, bathing, dressing, grooming, toileting, continence care, meal preparation, medication reminders and gentle mobility support around the home. Care is tailored to each person's preferences, cultural background and clinical needs.",
    },
    {
      id: "personal-same-carer-{slug}",
      question: "Will I have the same carer each visit?",
      answer:
        "Wherever possible, yes. Our small caseload model is built around consistency, so people are matched with a regular carer or small care team. Where leave or rostering means someone different is needed, we work to introduce a familiar face from the team.",
    },
    {
      id: "personal-dignity-{slug}",
      question: "How do you approach dignity and privacy?",
      answer:
        "Personal care touches on the most private parts of someone's day, and we take that seriously. Carers are trained to be unhurried, to talk through what they are about to do, to follow each person's lead, and to protect privacy at every step. We see dignity as a baseline, not an extra.",
    },
    {
      id: "personal-meals-{slug}",
      question: "Can you help with meal preparation?",
      answer:
        "Yes. We can help with planning, shopping, preparation and serving of meals, taking into account dietary requirements, cultural preferences and what someone actually enjoys eating. For people with swallowing difficulties or specific clinical needs, our nurses can advise.",
    },
    {
      id: "personal-mobility-{slug}",
      question: "What if I have mobility challenges?",
      answer:
        "We're experienced supporting people with reduced mobility safely at home in {region}. This includes help with transfers, the use of mobility aids, and gentle support to move around the home in a way that reduces falls risk. Where complex manual handling is involved, our nurses can assess and plan with you.",
    },
    {
      id: "personal-grooming-{slug}",
      question: "Do you assist with grooming and hygiene?",
      answer:
        "Yes. Our team helps with showering, bathing, hair washing, shaving, dressing, oral care and skin care, all delivered with discretion and respect. For some clients, just feeling fresh and dressed for the day is the difference between an ordinary day and a good one.",
    },
    {
      id: "personal-independence-{slug}",
      question: "Can personal care help me stay independent at home?",
      answer:
        "Yes, that is one of the main reasons people choose personal care. Having reliable, respectful support with daily tasks helps many people in {region} stay at home longer, instead of moving into residential care, while still feeling safe and looked after.",
    },
    {
      id: "personal-notice-{slug}",
      question: "How much notice do I need to book a carer?",
      answer:
        "It depends on what you need and our current roster. We try to set up regular care quickly. We will always be honest if we can't start when you'd like, rather than overpromising.",
    },
  ],
  parentHref: "/services/personal-care",
  related: ["in-home-nursing-care", "ndis-services"],
};

const COMPLEX_SERVICE: ServiceDefinition = {
  slug: "complex-care-support",
  title: "Complex Care Support",
  shortTitle: "Complex Care",
  snippetAnswer:
    "Complex care at home is specialised nursing for people with higher health needs (such as tracheostomy care, PEG feeding, catheter management and complex wound care), delivered safely in their own home.",
  schemaDescription:
    "Specialised in-home complex clinical nursing in {region}, Sydney, including PEG feeding, tracheostomy care, catheter management and complex wound care.",
  serviceOverview:
    "Complex care support from Gentle Care brings specialised clinical nursing into the home for people in {region} who need more than basic personal care or simple nursing tasks. Our nurses are experienced with PEG feeding, tracheostomy care, catheter management, complex wound care and ongoing monitoring of multiple conditions. We work alongside hospitals, specialists and GPs to follow established care plans, document changes carefully and escalate appropriately if anything looks different. Many of the people we support with complex care are NDIS participants with higher clinical support needs, veterans accessing DVA Community Nursing, and older Australians transitioning home from hospital after a complex admission. Family members are often deeply involved in this kind of care, and we build that into how we work: we explain what we're doing and why, support carers to understand what to look for, and never make families feel like they're guessing. We only take on complex care that is clinically appropriate to deliver at home, with clear escalation pathways back to hospital or specialist services if needed. The aim is to give people the option of staying safely at home, surrounded by what they know, rather than spending more time than necessary in hospital or residential settings.",
  fundingAndAccess:
    "Complex care can be funded through NDIS (where line items support skilled nursing and complex care), DVA Community Nursing, Support at Home and other aged care arrangements, or paid privately. The first step is usually a conversation: we want to understand the diagnosis, current care plan, who is already involved, and what is being asked of family carers in {region}. Urgent referrals (particularly for people about to be discharged from hospital) are prioritised. From there we'll review the care plan with the relevant clinical team, decide whether home delivery is safe and appropriate, and put a structured plan and service agreement in place. The first conversation is free and there is no pressure to commit before everyone is comfortable with the plan.",
  included: [
    "PEG feeding and nutrition support",
    "Tracheostomy care",
    "Catheter management",
    "Complex wound assessment and management",
    "Coordination with hospitals, specialists and GPs",
    "Family education and clear escalation steps",
  ],
  faqs: [
    {
      id: "complex-what-{slug}",
      question: "What counts as complex care in {region}?",
      answer:
        "Complex care covers higher-acuity nursing such as PEG feeding, tracheostomy care, catheter management, complex wound care and managing multiple conditions at once. It usually involves a specialist or hospital plan that needs to be followed carefully at home.",
    },
    {
      id: "complex-post-hospital-{slug}",
      question: "Do you have experience with post-hospital complex needs?",
      answer:
        "Yes. We regularly support people in {region} returning home after complex admissions. We coordinate with hospital discharge planners and treating teams, set up more frequent visits in the early days, and adjust care as someone stabilises.",
    },
    {
      id: "complex-trach-{slug}",
      question: "Can you manage tracheostomy care at home?",
      answer:
        "Yes. Our nurses are experienced with tracheostomy care, including airway care, monitoring and tube changes where this is part of the established plan, working alongside specialist services for ongoing oversight.",
    },
    {
      id: "complex-overnight-{slug}",
      question: "What if my condition requires overnight support?",
      answer:
        "We can provide overnight support and extended hours depending on care needs, funding and staff availability. We'll talk through what is realistic for your situation in {region} and be honest if a particular pattern of care isn't something we can sustain reliably.",
    },
    {
      id: "complex-coordination-{slug}",
      question: "Do you coordinate with hospitals and GPs?",
      answer:
        "Yes. Coordination with hospitals, specialists and GPs is a core part of complex care. We share clear visit notes, flag changes early, and follow established plans carefully so the wider treating team is never out of the loop.",
    },
    {
      id: "complex-palliative-{slug}",
      question: "Can you handle palliative care at home?",
      answer:
        "Yes. We support palliative care at home, working alongside specialist palliative care services where they are involved. Care focuses on comfort, symptom management, dignity and supporting families through what can be a very difficult time.",
    },
    {
      id: "complex-ventilator-{slug}",
      question: "What's your experience with ventilator-dependent clients?",
      answer:
        "Ventilator-dependent care is highly specialised and we'll always assess on a case-by-case basis whether home delivery is safe and appropriate, working closely with the relevant specialist and hospital teams. Where it isn't a good fit, we'll be honest and suggest alternatives.",
    },
    {
      id: "complex-emergency-{slug}",
      question: "How do I enquire about complex care?",
      answer:
        "For genuine emergencies, please call 000. For new complex care referrals in {region}, contact us to discuss your care needs. Urgent referrals (such as imminent hospital discharge) are prioritised so care can be set up in time.",
    },
  ],
  parentHref: "/services/complex-care",
  related: ["in-home-nursing-care", "dva-community-nursing"],
};

export const SERVICES: readonly ServiceDefinition[] = [
  NDIS_SERVICE,
  DVA_SERVICE,
  NURSING_SERVICE,
  PERSONAL_SERVICE,
  COMPLEX_SERVICE,
];

// ---------------------------------------------------------------------------
// Page generation
// ---------------------------------------------------------------------------

const HERO_TEMPLATES: Record<ServiceSlug, (region: string) => string> = {
  "ndis-services": (region) =>
    `Gentle Care Nursing is a registered NDIS provider supporting participants across ${region} with personalised in-home nursing, personal care and complex care. Our small, experienced team works closely with participants, families, plan managers and support coordinators to deliver consistent, person-centred support that fits each plan and each household. We deliberately keep our caseload small so participants get more dedicated care from familiar faces, not a rotating roster of agency staff. Across ${region}, families and coordinators choose Gentle Care for the same reasons: clear communication, reliable visits, and care that respects choice, culture and routine. Whether you're new to the NDIS, in the middle of a plan or coordinating support after a hospital stay, we're happy to have a calm, no-pressure conversation about how we might help.`,
  "dva-community-nursing": (region) =>
    `Gentle Care Nursing is a DVA Contracted Community Nursing Provider, supporting eligible Veteran Card holders across ${region} with clinically required nursing and personal care services at home. Our team works from a referral by a GP or treating doctor and follows the assessed care plan with respect for each veteran's history, preferences and routine. We keep care relationship-based: a small, consistent team rather than a rotating roster, so visits feel familiar and trusted. Across ${region}, we support veterans living independently, those returning home from hospital, and partners caring for a loved one who needs more clinical support than they can comfortably provide on their own. We manage claiming directly with DVA so eligible veterans have nothing to invoice or chase.`,
  "in-home-nursing-care": (region) =>
    `Gentle Care Nursing brings clinical expertise into the home for individuals and families across ${region}. Our AHPRA-registered nurses provide tailored nursing and support at home (wound care, medication management, catheter and continence care, health monitoring and chronic disease support), delivered calmly and without rushing. We work alongside GPs, specialists and hospital discharge teams so care is well-coordinated, and we keep our caseload small so a consistent nurse or small team can build trust with the person at the centre of care. Across ${region}, we support older Australians ageing at home, NDIS participants needing skilled nursing, veterans accessing DVA Community Nursing, and private clients who want professional nursing without entering a facility.`,
  "personal-care-daily-living": (region) =>
    `Gentle Care Nursing provides consistent, person-centred personal care and daily living assistance across ${region}. Our carers help with the daily tasks that matter most (showering, dressing, grooming, toileting, meal preparation and gentle mobility support), in a way that is unhurried, respectful and quietly protective of dignity. We keep our caseload small so each person is matched with a small, regular care team that learns routines, preferences and the little details that make support feel calm rather than clinical. Across ${region}, we work with older Australians ageing at home, NDIS participants, veterans accessing DVA, and families who want reliable, respectful support for a loved one. Where personal care sits alongside clinical needs, our registered nurses oversee the plan to keep everything joined-up.`,
  "complex-care-support": (region) =>
    `Gentle Care Nursing brings specialised clinical care into the home for people in ${region} who need more than basic personal care or simple nursing tasks. Our nurses are experienced with PEG feeding, tracheostomy care, catheter management and complex wound care, working alongside hospitals, specialists and GPs to follow established care plans safely. We only take on complex care that is clinically appropriate to deliver at home, with clear escalation pathways and careful documentation. Across ${region}, we support NDIS participants with higher clinical needs, veterans accessing DVA Community Nursing, and older Australians transitioning home from hospital after a complex admission, so people have the option of staying safely at home, surrounded by what they know.`,
};

function injectRegion(text: string, region: string): string {
  return text.replace(/\{region\}/g, region);
}
function injectService(text: string, service: string): string {
  return text.replace(/\{service\}/g, service);
}
function injectFaq(faq: ServiceRegionFaq, region: string, slug: string): ServiceRegionFaq {
  return {
    id: faq.id.replace(/\{slug\}/g, slug),
    question: injectRegion(faq.question, region),
    answer: injectRegion(faq.answer, region),
  };
}

const BRAND_SUFFIX = " | Gentle Care Nursing Services";

// Segments stay short enough that the layout template keeps the rendered
// title at 60 characters or fewer, with the brand added once.
const SERVICE_REGION_TITLES: Record<string, string> = {
  "ndis-services/inner-west": "NDIS Nursing Inner West",
  "ndis-services/sydney-cbd-east": "NDIS Eastern Suburbs",
  "ndis-services/north-shore": "NDIS Lower North Shore",
  "dva-community-nursing/inner-west": "DVA Nursing Inner West",
  "dva-community-nursing/sydney-cbd-east": "DVA Eastern Suburbs",
  "dva-community-nursing/north-shore": "DVA Lower North Shore",
  "in-home-nursing-care/inner-west": "Nursing Inner West Sydney",
  "in-home-nursing-care/sydney-cbd-east": "Nursing Eastern Suburbs",
  "in-home-nursing-care/north-shore": "Nursing Lower North Shore",
  "personal-care-daily-living/inner-west": "Personal Care Inner West",
  "personal-care-daily-living/sydney-cbd-east": "Personal Care East Sydney",
  "personal-care-daily-living/north-shore": "Personal Care Lower Shore",
  "complex-care-support/inner-west": "Complex Care Inner West",
  "complex-care-support/sydney-cbd-east": "Complex Care East Sydney",
  "complex-care-support/north-shore": "Complex Care Lower Shore",
  "ndis-services/hunters-hill-and-surrounds": "NDIS Hunters Hill Sydney",
  "dva-community-nursing/hunters-hill-and-surrounds": "DVA Hunters Hill Sydney",
  "in-home-nursing-care/hunters-hill-and-surrounds": "Nursing Hunters Hill",
  "personal-care-daily-living/hunters-hill-and-surrounds": "Personal Care Hunters Hill",
  "complex-care-support/hunters-hill-and-surrounds": "Complex Care Hunters Hill",
};

const SERVICE_REGION_DESCRIPTIONS: Record<ServiceSlug, string> = {
  "in-home-nursing-care":
    "In-home nursing care across {region}, delivered by experienced nurses with calm, clear communication. Call 1300 004 267 to enquire.",
  "dva-community-nursing":
    "DVA Community Nursing across {region} for eligible Veteran Card holders. Call 1300 004 267 to discuss a referral.",
  "ndis-services":
    "Registered NDIS in-home nursing and personal support across {region}. Talk with our team on 1300 004 267 to discuss your NDIS plan.",
  "complex-care-support":
    "In-home complex care and high-intensity nursing support across {region}. Contact Gentle Care on 1300 004 267 to discuss your needs.",
  "personal-care-daily-living":
    "In-home personal care and daily living support across {region}, tailored to your routine. Call 1300 004 267 to enquire.",
};

function regionMetaDescription(serviceSlug: ServiceSlug, regionName: string): string {
  const regionLabel = regionName === "Hunters Hill and surrounding areas" ? "Hunters Hill surrounds" : regionName;
  return SERVICE_REGION_DESCRIPTIONS[serviceSlug].replaceAll("{region}", regionLabel);
}

function shortLocationTitle(label: string, regionName: string): string {
  const withSydney = /sydney/i.test(regionName)
    ? `${label} ${regionName}`
    : `${label} ${regionName} Sydney`;
  if ((withSydney + BRAND_SUFFIX).length <= 60) return withSydney;
  return `${label} ${regionName}`;
}

function buildPage(
  service: ServiceDefinition,
  region: RegionDefinition
): ServiceRegionPageData {
  const path = `/services/${service.slug}/${region.slug}`;
  // The layout appends " | Gentle Care Nursing Services". Do not add a second
  // brand here. Over-long segments are replaced above so the rendered title
  // stays at 60 characters or fewer.
  const metaTitle =
    SERVICE_REGION_TITLES[`${service.slug}/${region.slug}`] ??
    shortLocationTitle(service.shortTitle, region.region);
  // Region name only, so "Sydney CBD & East" is not followed by another ", Sydney".
  const metaDescription = regionMetaDescription(service.slug, region.region);
  return {
    serviceSlug: service.slug,
    regionSlug: region.slug,
    service,
    region,
    path,
    metaTitle,
    metaDescription,
    // Western Sydney and South Sydney already end in Sydney. Do not add it again.
    h1: `${service.title} Across ${region.region}${region.region.endsWith("Sydney") ? "" : " Sydney"}`,
    hero: HERO_TEMPLATES[service.slug](region.region),
    serviceOverview: injectRegion(service.serviceOverview, region.region),
    regionalContext: injectService(region.regionalContext, service.shortTitle),
    fundingAndAccess: injectRegion(service.fundingAndAccess, region.region),
    included: service.included,
    faqs: service.faqs.map((faq) => injectFaq(faq, region.region, region.slug)),
    ctaTitle: `Ready to arrange ${service.title.toLowerCase()} in ${region.region}?`,
    ctaDescription: `Tell us a little about your situation so we can discuss your care needs and next steps. Urgent referrals in ${region.region} are prioritised.`,
  };
}

const DVA_AREA_META: Record<string, string> = {
  "north-shore":
    "DVA Community Nursing in the Lower North Shore for eligible Veteran Card holders. See how referrals work. Call 1300 004 267.",
  "hunters-hill-and-surrounds":
    "DVA Community Nursing in Hunters Hill, Gladesville, Ryde and Putney for eligible Veteran Card holders. Call 1300 004 267.",
  "inner-west":
    "DVA Community Nursing in the Inner West, including Strathfield, Concord and Burwood, for eligible Veteran Card holders. Call 1300 004 267.",
};

const DVA_AREA_H1: Record<string, string> = {
  "hunters-hill-and-surrounds":
    "DVA Community Nursing in Hunters Hill and Surrounding Areas",
};

const EASTERN_DVA_FAQS = [
  {
    id: "dva-hospital-referral-sydney-cbd-east",
    question: "Can a hospital team write the referral?",
    answer:
      "Yes. A treating doctor in hospital, a hospital discharge planner or a nurse practitioner can write a written referral. A GP can also write one.",
  },
  {
    id: "dva-vhc-sydney-cbd-east",
    question: "Is Veterans' Home Care the same as DVA Community Nursing?",
    answer:
      "No. Veterans' Home Care is a separate DVA program. You can read more on our DVA community nursing page.",
  },
] as const;

function applyDvaPageOverrides(page: ServiceRegionPageData): ServiceRegionPageData {
  if (page.serviceSlug !== "dva-community-nursing") return page;
  if (page.regionSlug === "sydney-cbd-east") {
    return {
      ...page,
      faqs: [...page.faqs, ...EASTERN_DVA_FAQS],
      eligibilitySnippet: true,
    };
  }
  const metaDescription = DVA_AREA_META[page.regionSlug];
  if (!metaDescription) return page;
  return {
    ...page,
    metaDescription,
    h1: DVA_AREA_H1[page.regionSlug] ?? page.h1,
  };
}

export const SERVICE_REGION_PAGES: readonly ServiceRegionPageData[] = SERVICES.flatMap(
  (service) => REGIONS.map((region) => applyDvaPageOverrides(buildPage(service, region)))
);

export function getServiceRegionPage(
  serviceSlug: string,
  regionSlug: string
): ServiceRegionPageData | undefined {
  return SERVICE_REGION_PAGES.find(
    (p) => p.serviceSlug === serviceSlug && p.regionSlug === regionSlug
  );
}

export function getAllServiceRegionParams(): { service: string; region: string }[] {
  return SERVICE_REGION_PAGES.map((p) => ({
    service: p.serviceSlug,
    region: p.regionSlug,
  }));
}

export function getSiblingServiceRegionPages(
  serviceSlug: string,
  regionSlug: string
): ServiceRegionPageData[] {
  return SERVICE_REGION_PAGES.filter(
    (page) => page.regionSlug === regionSlug && page.serviceSlug !== serviceSlug
  );
}

export function getServiceBySlug(slug: string): ServiceDefinition | undefined {
  return SERVICES.find((s) => s.slug === slug);
}

export function getRegionBySlug(slug: string): RegionDefinition | undefined {
  return REGIONS.find((r) => r.slug === slug);
}
