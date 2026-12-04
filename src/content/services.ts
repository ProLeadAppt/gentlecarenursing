/**
 * Service definitions and full page content.
 * Single source of truth for all service pages.
 */

import type { ServicePageData } from "@/components/sections/ServicePageLayout";

const NDIS_SOURCE = {
  label: "NDIS Quality and Safeguards Commission",
  url: "https://www.ndiscommission.gov.au/",
} as const;

const DVA_SOURCE = {
  label: "Department of Veterans' Affairs Community Nursing",
  url: "https://www.dva.gov.au/what-we-help-with/care-at-home-and-aged-care-services/living-independently/dva-in-home-programs/community-nursing",
} as const;

const AGED_CARE_SOURCE = {
  label: "My Aged Care",
  url: "https://www.myagedcare.gov.au/",
} as const;

const INTERNAL_SOURCE = {
  label: "Gentle Care Nursing Services intake and service information",
  url: "https://gentlecarenursing.com.au/contact",
} as const;

export interface ServiceDefinition {
  slug: string;
  title: string;
  /** One-line, outcome-focused benefit statement for the service */
  benefitLine: string;
  /** Short descriptive line used as supporting copy where needed */
  shortDescription: string;
  href: string;
}

export const SERVICES: ServiceDefinition[] = [
  {
    slug: "personal-care",
    title: "Personal Care",
    benefitLine: "Support with daily living that protects dignity and choice.",
    shortDescription: "Assistance with bathing, dressing, grooming, and mobility.",
    href: "/services/personal-care",
  },
  {
    slug: "nursing-care",
    title: "Clinical Nursing",
    benefitLine:
      "Skilled nursing care at home, focused on safety, calm communication, and respect for your routine.",
    shortDescription:
      "Wound care, medication management, and clinical monitoring delivered with attention to detail.",
    href: "/services/nursing-care",
  },
  {
    slug: "community-participation",
    title: "Community Participation",
    benefitLine: "Stay connected with your community and achieve your goals.",
    shortDescription: "Support for social activities, appointments, and social inclusion.",
    href: "/services/community-participation",
  },
  {
    slug: "complex-care",
    title: "Complex Care Support",
    benefitLine: "Specialised clinical care for higher-need participants.",
    shortDescription: "PEG feeding, tracheostomy care, and complex health management.",
    href: "/services/complex-care",
  },
  {
    slug: "overnight-support",
    title: "Overnight Support",
    benefitLine: "Peace of mind and safety while you sleep.",
    shortDescription: "Active overnight care or sleepover support for peace of mind.",
    href: "/services/overnight-support",
  },
  {
    slug: "post-hospital-care",
    title: "Post-Hospital Support",
    benefitLine: "Support recovery and regain independence after leaving hospital.",
    shortDescription: "Skilled nursing and personal care during your transition home.",
    href: "/services/post-hospital-care",
  },
];

// ---------------------------------------------------------------------------
// Full page content for each service
// ---------------------------------------------------------------------------

export const NDIS_PAGE: ServicePageData = {
  title: "NDIS Services",
  href: "/ndis",
  reviewedAt: "2026-07-07",
  image: {
    src: "/images/national-cancer-institute-BxXgTQEw1M4-unsplash.webp",
    alt: "Hands supporting a patient in a calm clinical home-care setting",
    caption: "Practical in-home support for NDIS participants with complex or ongoing care needs.",
  },
  snippetAnswer:
    "NDIS in-home nursing is skilled nursing and personal care at home for NDIS participants, delivered by a registered NDIS provider like Gentle Care Nursing Services across Sydney.",
  intro:
    // Updated 2026-06-10 per Gemma's brief — replaced verbose old intro
    // with her verbatim NDIS wording.
    "Gentle Care Nursing Services is a registered NDIS provider supporting participants with in-home care, daily personal activities, community access, high intensity supports, and supported independent living needs. We work closely with participants, families, guardians, and support coordinators to deliver safe, consistent, person-centred care that actually fits the plan and the person.",
  evidence: {
    heading: "Quick facts: NDIS in-home nursing with Gentle Care",
    intro: "Citable facts for NDIS participants, support coordinators, plan managers, and families looking at providers in Sydney.",
    items: [
      { label: "Registration", value: "Registered NDIS provider, compliant with the NDIS Quality and Safeguards Commission.", icon: "registration", references: [NDIS_SOURCE] },
      { label: "Service area", value: "Sydney and surrounds — Inner West, North Shore, Northern Beaches, Western Sydney, South Sydney, CBD and East.", icon: "area", references: [INTERNAL_SOURCE] },
      { label: "Enquiries and referrals", value: "Contact us to discuss NDIS support. Urgent referrals are prioritised.", icon: "response", references: [NDIS_SOURCE] },
      { label: "Plan management", value: "We work with NDIA-managed, plan-managed, and self-managed participants.", icon: "funding", references: [INTERNAL_SOURCE] },
      { label: "Funding categories", value: "Core Supports (Assistance with Daily Life) and Capacity Building line items, where applicable.", icon: "funding", references: [INTERNAL_SOURCE] },
      { label: "Scope of support", value: "In-home nursing, personal care, complex care (PEG, tracheostomy, catheter), and community participation.", icon: "scope", references: [INTERNAL_SOURCE] },
    ],
  },

  whoItHelps: {
    title: "Who This Is For",
    description:
      "Our NDIS services are designed for participants and the people who support them.",
    audiences: [
      "NDIS participants needing in-home nursing or personal care",
      "Families managing care for a loved one with a disability",
      "Support coordinators looking for a reliable care provider",
      "Plan managers seeking quality service delivery",
      "Participants transitioning from hospital or facility care",
      "People with complex care needs requiring skilled nursing",
    ],
  },

  supportAvailable: {
    title: "What Support Is Available",
    description:
      "We provide a range of NDIS-funded supports tailored to individual participant goals and needs.",
    features: [
      {
        title: "In-Home Nursing",
        description:
          "Skilled nurses delivering clinical care in your home: medication management, wound care, health monitoring, and more.",
      },
      {
        title: "Personal Care",
        description:
          "Assistance with daily living activities including bathing, dressing, grooming, mobility support, and meal preparation.",
      },
      {
        title: "Community Access Support",
        description:
          "Help to participate in community activities, attend appointments, and build independence outside the home.",
      },
      {
        title: "Care Coordination",
        description:
          "Working with your support coordinator and other providers to ensure seamless, well-managed care delivery.",
      },
      {
        title: "Respite Care",
        description:
          "Short-term support to give regular carers a break while maintaining continuity and quality of care.",
      },
      {
        title: "Complex Care Support",
        description:
          "Specialised nursing for participants with complex health needs, including tracheostomy care, PEG feeding, and catheter management.",
      },
    ],
  },

  whyChoose: {
    title: "Why Choose Gentle Care for NDIS",
    description:
      "We do things differently, and it makes a real difference for participants and coordinators.",
    reasons: [
      {
        title: "Registered NDIS Provider",
        description:
          "Fully registered, compliant, and audited, so support coordinators and plan managers can refer with confidence.",
      },
      {
        title: "Smaller Client Load",
        description:
          "We deliberately keep caseloads smaller so every participant gets more attentive, consistent support, not a rushed service.",
      },
      {
        title: "Fast and simple care setup",
        description:
          "We keep setup simple and talk through your support needs and next steps.",
      },
    ],
  },

  faqs: [
    {
      id: "ndis-registered",
      question: "Is Gentle Care Nursing Services a registered NDIS provider?",
      answer:
        "Yes. Gentle Care Nursing Services is a fully registered NDIS provider. We meet all quality and safety standards required by the NDIS Quality and Safeguards Commission.",
    },
    {
      id: "ndis-get-started",
      question: "How do I get started with NDIS services?",
      answer:
        "You or your support coordinator can reach out through our Request Care form. We'll listen to what you need and talk about how we can help.",
    },
    {
      id: "ndis-funding",
      question: "What NDIS funding categories do you work with?",
      answer:
        "We work across Core Supports (Assistance with Daily Life) and Capacity Building categories. Your support coordinator can confirm which line items apply to your plan.",
    },
  ],

  cta: {
    title: "Ready to Get Started with NDIS Support?",
    description:
      "Submit your enquiry or referral to discuss your support needs.",
  },
  relatedLinks: [
    {
      title: "NDIS in-home nursing guide",
      href: "/blog/understanding-ndis-in-home-nursing",
      description: "A plain-English guide to what NDIS nursing can cover and how to access it.",
    },
    {
      title: "Complex Care Support",
      href: "/services/complex-care",
      description: "Higher-acuity support such as PEG feeding, tracheostomy care, and catheter management.",
    },
    {
      title: "Request Care / Referral",
      href: "/referral",
      description: "Enquiries and referrals for participants, families, plan managers, and support coordinators.",
    },
  ],
};

export const DVA_PAGE: ServicePageData = {
  title: "DVA & Community Nursing",
  href: "/dva",
  reviewedAt: "2026-07-07",
  image: {
    src: "/images/carer-elderly.webp",
    alt: "A carer supporting an older adult at home",
    caption: "Warm, respectful community nursing and personal support for eligible veterans.",
  },
  snippetAnswer:
    "DVA Community Nursing is in-home nursing and care for eligible Veteran Card holders, funded by the Department of Veterans' Affairs and delivered by contracted providers like Gentle Care Nursing Services in Sydney.",
  intro:
    // Updated 2026-06-10 per Gemma's brief — replaced verbose old intro
    // with her verbatim DVA wording.
    "Gentle Care Nursing Services provides community nursing and in-home support for eligible DVA clients. We assist veterans and their families with nursing care, personal care, post-hospital support, and ongoing care needs at home, subject to DVA eligibility and clinical assessment. For eligible veterans, care is clinically necessary, directly claimed through DVA, and delivered with respect and no unnecessary fuss.",
  evidence: {
    heading: "Quick facts: DVA Community Nursing with Gentle Care",
    intro: "Citable facts for veterans, war widows and widowers, families, GPs, and hospital discharge planners arranging DVA-funded nursing at home.",
    items: [
      { label: "Contract status", value: "DVA Contracted Community Nursing Provider, delivering services under the DVA Community Nursing programme.", icon: "registration", references: [DVA_SOURCE] },
      { label: "Eligibility", value: "Veteran Card (All Conditions) holders, and Veteran Card (Specific Conditions) holders for an accepted condition, with a written referral from a GP, hospital doctor, discharge planner or nurse practitioner.", icon: "credential", references: [DVA_SOURCE] },
      { label: "Out-of-pocket cost", value: "No out-of-pocket cost for clinically required, DVA-approved care — claims submitted directly to DVA.", icon: "funding", references: [DVA_SOURCE] },
      { label: "Service area", value: "Sydney and surrounds — visits coordinated around real driving distances and household preferences.", icon: "area", references: [INTERNAL_SOURCE] },
      { label: "Enquiries and referrals", value: "Contact us to discuss a referral. Post-hospital referrals are prioritised.", icon: "response", references: [INTERNAL_SOURCE] },
      { label: "Scope of support", value: "Wound care, medication management, continence and catheter care, chronic disease monitoring, and personal care where part of approved care.", icon: "scope", references: [INTERNAL_SOURCE] },
    ],
  },

  whoItHelps: {
    title: "Who This Is For",
    description:
      "Our DVA and community nursing services support veterans and their families across multiple care needs.",
    audiences: [
      "Veterans with a DVA Gold or White Card",
      "War widows and widowers eligible for DVA-funded care",
      "Families supporting a veteran at home",
      "Healthcare professionals referring DVA clients",
      "Veterans transitioning from hospital to home care",
      "Clients needing ongoing community nursing support",
    ],
  },

  supportAvailable: {
    title: "What Support Is Available",
    description:
      "We provide DVA-funded and community nursing services tailored to individual health needs.",
    features: [
      {
        title: "Community Nursing",
        description:
          "Experienced nurses providing clinical care at home: wound management, medication administration, health assessments, and chronic disease monitoring.",
      },
      {
        title: "Personal Care",
        description:
          "Help with daily living: bathing, dressing, grooming, toileting, mobility assistance, and meal support.",
      },
      {
        title: "Post-Hospital Care",
        description:
          "Nursing support after hospital discharge to help veterans recover safely at home with continuity of care.",
      },
      {
        title: "Chronic Disease Management",
        description:
          "Ongoing nursing support for veterans managing conditions like diabetes, COPD, heart disease, and other chronic illnesses.",
      },
      {
        title: "Wound Care",
        description:
          "Specialist wound assessment and management by experienced nurses in the comfort of your home.",
      },
      {
        title: "Medication Management",
        description:
          "Assistance with medication administration, compliance monitoring, and liaison with treating doctors and pharmacists.",
      },
    ],
  },

  whyChoose: {
    title: "Why Choose Gentle Care for DVA",
    description:
      "Veterans deserve dedicated, high-quality care, and that's exactly what we provide.",
    reasons: [
      {
        title: "DVA Contracted Community Nursing Provider",
        description:
          "We are a DVA Contracted Community Nursing provider, supporting eligible Veteran Card holders with clinically required nursing and personal care at home. Claims are handled directly and eligible care has no out-of-pocket cost.",
      },
      {
        title: "Personalised, Respectful Care",
        description:
          "We take time to understand each veteran's needs and preferences. A smaller client load means more dedicated support and less repetition.",
      },
      {
        title: "Enquiries and Referrals",
        description:
          "We discuss referrals and enquiries with veterans and families to understand their support needs.",
      },
    ],
  },

  faqs: [
    {
      id: "dva-veteran-card-eligibility",
      question: "Who is eligible for DVA community nursing?",
      answer:
        "You may be eligible if you have an assessed clinical need for nursing or personal care at home and hold a Veteran Card (All Conditions). Veteran Card (Specific Conditions) holders can also be eligible for an accepted condition, a DVA-accepted mental health condition, or care under NLHC or PAMT. DVA confirms Specific Conditions eligibility before care starts.",
    },
    {
      id: "dva-community-nursing-referral",
      question: "How do I get a referral for DVA community nursing?",
      answer:
        "Ask your GP, your treating doctor in hospital, a hospital discharge planner or a nurse practitioner for a written referral. It is sent directly to a DVA contracted provider such as Gentle Care. GP referrals last 12 months. Hospital and nurse practitioner referrals last 6 weeks, then you need a new GP referral.",
    },
    {
      id: "dva-community-nursing-cost",
      question: "Does DVA community nursing cost anything?",
      answer:
        "No. If you are eligible, DVA pays for clinically required care delivered by a DVA contracted community nursing provider, so there is no cost to you. If any provider asks you to pay for DVA community nursing, do not pay the account. Contact DVA on 1800 838 372 instead.",
    },
    {
      id: "dva-eligibility",
      question: "Who is eligible for DVA-funded care?",
      answer:
        "Veterans with a DVA Gold Card or White Card may be eligible for community nursing and personal care services. Eligibility depends on your card type and assessed care needs. Contact DVA or speak with us to discuss your situation.",
    },
    {
      id: "dva-cost",
      question: "Is there a cost for DVA services?",
      answer:
        "For eligible veterans, DVA-funded services are provided at no out-of-pocket cost. We handle all claims directly with DVA on your behalf.",
    },
    {
      id: "dva-referral",
      question: "How do I arrange DVA community nursing in Sydney?",
      answer:
        "Submit an enquiry through our Request Care form, or contact us directly. We'll work with the veteran, their family, and their treating team to arrange appropriate care.",
    },
  ],

  cta: {
    title: "Request DVA or Community Nursing Support",
    description:
      "Get in touch and we'll arrange the right care for you or your loved one.",
  },
  relatedLinks: [
    {
      title: "Clinical nursing at home",
      href: "/services/nursing-care",
      description: "Explore nursing care at home.",
    },
    {
      title: "Post-hospital care after discharge",
      href: "/services/post-hospital-care",
      description: "Support for veterans transitioning safely from hospital to home.",
    },
    {
      title: "Aged care at home",
      href: "/aged-care",
      description: "Older adult support that often overlaps with veteran care needs.",
    },
    {
      title: "Request Care / Referral",
      href: "/referral",
      description: "Referral pathway for families, veterans, and discharge planners.",
    },
  ],
};

export const AGED_CARE_PAGE: ServicePageData = {
  title: "Aged Care at Home / Support at Home",
  href: "/aged-care",
  reviewedAt: "2026-07-07",
  image: {
    src: "/images/age-cymru-2obyM4zYt3Y-unsplash.webp",
    alt: "An aged-care worker supporting an older woman in a relaxed home setting",
    caption: "Support that helps older Australians stay safe and comfortable at home.",
  },
  snippetAnswer:
    "We support older Australians through Support at Home, DVA, and private care arrangements. We can also work with clients, families and care partners to deliver approved in-home nursing and personal care services.",
  intro:
    // Updated 2026-06-10 per Gemma's brief — replaced verbose old intro
    // with her verbatim Aged Care wording.
    "We support aged care clients to remain safe and comfortable at home. Our services can include personal care, nursing support, companionship, transport assistance, respite support, and help after hospital discharge.",
  evidence: {
    heading: "Quick facts: in-home aged care with Gentle Care",
    intro: "Citable facts for older Australians, families, hospital discharge planners, and GPs arranging in-home aged care across Sydney.",
    items: [
      { label: "Funding accepted", value: "Support at Home, Commonwealth Home Support Programme (CHSP), DVA Community Nursing, and private fee-for-service.", icon: "funding", references: [DVA_SOURCE, AGED_CARE_SOURCE] },
      { label: "Service area", value: "Sydney and surrounds, including the Inner West, North Shore, Northern Beaches, Western Sydney, and CBD and East.", icon: "area", references: [INTERNAL_SOURCE] },
      { label: "Enquiries and referrals", value: "Contact us to discuss your care needs. Hospital-discharge referrals are prioritised.", icon: "response", references: [INTERNAL_SOURCE] },
      { label: "Assessment pathway", value: "We can work with My Aged Care assessment outcomes (ACAT/ACAS) and existing aged care packages.", icon: "credential", references: [AGED_CARE_SOURCE] },
      { label: "Scope of support", value: "In-home nursing, personal care, medication support, post-hospital recovery, and wellness checks.", icon: "scope", references: [INTERNAL_SOURCE] },
      { label: "Caseload model", value: "Deliberately small caseload for consistent staff matching and stronger continuity of care.", icon: "credential" },
    ],
  },

  whoItHelps: {
    title: "Who This Is For",
    description:
      "Our aged care services support older Australians and the families and professionals who care for them.",
    audiences: [
      "Older Australians wanting to stay at home",
      "Families looking for in-home care for a parent or relative",
      "Support at Home recipients",
      "CHSP (Commonwealth Home Support Programme) clients",
      "Hospital discharge planners arranging post-acute home care",
      "GPs and specialists referring patients for nursing at home",
    ],
  },

  supportAvailable: {
    title: "Support Options",
    description:
      "We provide a range of in-home services to support older Australians with their health and daily living needs.",
    features: [
      {
        title: "In-Home Nursing",
        description:
          "Experienced nurses providing clinical care at home: medication management, wound care, health monitoring, and chronic disease support.",
      },
      {
        title: "Personal Care Assistance",
        description:
          "Help with bathing, dressing, grooming, mobility, toileting, and other daily activities to maintain comfort and dignity.",
      },
      {
        title: "Medication Support",
        description:
          "Assistance with medication administration, compliance checks, and coordination with doctors and pharmacists.",
      },
      {
        title: "Post-Hospital Recovery",
        description:
          "Short-term or ongoing nursing support after a hospital stay to help older adults recover safely at home.",
      },
      {
        title: "Wellness Checks",
        description:
          "Regular health assessments and monitoring to identify changes early and keep treating teams informed.",
      },
      {
        title: "Companion and Daily Living Support",
        description:
          "Assistance with meal preparation, light housekeeping, social engagement, and getting to appointments.",
      },
    ],
  },

  whyChoose: {
    title: "Why Choose Gentle Care for Aged Care",
    description:
      "We believe every older Australian deserves care that feels personal, not institutional.",
    reasons: [
      {
        title: "Ageing in Place",
        description:
          "We help older Australians stay at home longer by providing the right level of support, from light assistance to complex nursing.",
      },
      {
        title: "Dedicated, Consistent Carers",
        description:
          "Smaller client load means familiar faces, stronger relationships, and more attentive care for your loved one.",
      },
      {
        title: "Family Peace of Mind",
        description:
          "We communicate regularly with families so you always know how your loved one is going. No surprises.",
      },
    ],
  },

  faqs: [
    {
      id: "aged-care-funding",
      question: "What funding options are available for aged care?",
      answer:
        "We work with Support at Home, the Commonwealth Home Support Programme (CHSP), DVA, and private funding. Your aged care assessment team (ACAT or ACAS) can help you understand if you are eligible for government-funded support.",
    },
    {
      id: "aged-care-start",
      question: "How do I arrange care for my parent or loved one?",
      answer:
        "Submit an enquiry through our Request Care form or contact us directly. We'll discuss your loved one's needs and help you understand the best care options available.",
    },
    {
      id: "aged-care-differ",
      question: "What makes Gentle Care different from other aged care providers?",
      answer:
        "We take on fewer clients so each person gets more dedicated, personalised care. Our focus is on quality over volume, and families tell us they notice the difference.",
    },
  ],

  cta: {
    title: "Arrange In-Home Aged Care Support",
    description:
      "Get in touch to discuss care options for your loved one.",
  },
  relatedLinks: [
    {
      title: "What Families Should Know About Aged Care",
      href: "/blog/what-families-should-know-about-aged-care",
      description: "A practical guide for families comparing home care options.",
    },
    {
      title: "Post-hospital nursing & care",
      href: "/services/post-hospital-care",
      description: "Short-term support that helps older adults recover safely at home.",
    },
    {
      title: "Clinical Nursing at Home",
      href: "/services/nursing-care",
      description: "Clinical support for medication, wound care, and routine observations.",
    },
  ],
};

export const PRIVATE_NURSING_PAGE: ServicePageData = {
  title: "Private Nursing & Personal Care",
  href: "/private-nursing",
  image: {
    src: "/images/hero-hands.webp",
    alt: "Hands held together in a caring support moment",
    caption: "Private in-home nursing tailored around the person, the family, and the day-to-day routine.",
  },
  snippetAnswer:
    "Private in-home nursing is nursing and personal care you pay for yourself (not NDIS, DVA, or aged care funded), with suitability, availability and costs confirmed before care is arranged.",
  intro:
    "When you need nursing or personal care outside of funded programs, Gentle Care Nursing Services provides private in-home services tailored to your needs. Contact the team to discuss your care needs, location, preferred schedule and costs. Care can be arranged only once suitability and availability are confirmed.",

  evidence: {
    heading: "Quick facts: private nursing with Gentle Care",
    intro: "Citable facts for people wanting fee-for-service nursing or personal care at home across Sydney.",
    items: [
      { label: "Service area", value: "Sydney and surrounds. Contact the team to confirm availability for your suburb and preferred visit times.", icon: "area", references: [INTERNAL_SOURCE] },
      { label: "Enquiries and availability", value: "Tell us your care needs, suburb and preferred start date so the team can confirm suitability and availability.", icon: "response" },
      { label: "Funding model", value: "Fee-for-service private care, with optional support to supplement funded services.", icon: "funding" },
      { label: "Scope of support", value: "Nursing, personal care, post-surgical recovery, respite, and short-term or ongoing support.", icon: "scope", references: [INTERNAL_SOURCE] },
      { label: "Care style", value: "Flexible scheduling, transparent quoting, and care tailored around the person and family routine.", icon: "credential" },
    ],
  },

  whoItHelps: {
    title: "Who This Is For",
    description:
      "Private care may suit people seeking self-funded in-home nursing or personal care, subject to assessment and availability.",
    audiences: [
      "Individuals recovering from surgery or illness",
      "Families seeking extra support for a loved one",
      "People not yet eligible for funded care programs",
      "Clients wanting to top up existing funded services",
      "Professionals needing temporary nursing support",
      "People wanting to discuss self-funded care and current availability",
    ],
  },

  supportAvailable: {
    title: "What We Provide",
    description:
      "Our private services cover the same high standard of care as our funded programs, available on a fee-for-service basis.",
    features: [
      {
        title: "Private Nursing",
        description:
          "Experienced nurses providing clinical care at home: wound care, injections, health assessments, medication management, and post-surgical support.",
      },
      {
        title: "Personal Care",
        description:
          "Assistance with bathing, dressing, grooming, mobility, and daily living activities to support comfort and independence.",
      },
      {
        title: "Post-Surgery Recovery",
        description:
          "Skilled nursing care during recovery: wound monitoring, medication management, and coordination with your treating team.",
      },
      {
        title: "Respite for Families",
        description:
          "Give regular carers a break while ensuring your loved one receives professional, compassionate care at home.",
      },
      {
        title: "Flexible Scheduling",
        description:
          "Discuss one-off visits, regular weekly support or short-term care during recovery. Scheduling depends on suitability and staff availability.",
      },
      {
        title: "Health Monitoring",
        description:
          "Regular wellness checks and health monitoring for individuals managing chronic conditions or recovering at home.",
      },
    ],
  },

  whyChoose: {
    title: "Why Choose Gentle Care for Private Services",
    description:
      "When you're paying for care directly, you deserve the same quality-focused, relationship-based support we provide to every client.",
    reasons: [
      {
        title: "Discuss Your Start Date",
        description:
          "Tell us your preferred start date so we can check suitability and availability.",
      },
      {
        title: "Discuss Your Schedule",
        description:
          "Tell us your preferred visit times and frequency so we can confirm what is available and suitable.",
      },
      {
        title: "Same High Standard",
        description:
          "All care is delivered by qualified nurses and carers to the same professional standard as our funded services.",
      },
    ],
  },

  faqs: [
    {
      id: "private-cost",
      question: "How much does private nursing cost?",
      answer:
        "Costs depend on the type of care, duration, and frequency. Contact us for a personalised quote. We'll be transparent about pricing with no hidden fees.",
    },
    {
      id: "private-start",
      question: "How quickly can care start?",
      answer:
        "Timing depends on your care needs, location and current staff availability. Contact the team to confirm a suitable start date before arranging care.",
    },
    {
      id: "private-combine",
      question: "Can I combine private care with funded services?",
      answer:
        "Private care may supplement funded services, depending on your circumstances and funding rules. Confirm which services are privately paid, which are funded and any provider arrangements before agreeing to care.",
    },
  ],

  cta: {
    title: "Arrange Private In-Home Care",
    description:
      "Contact us for a personalised quote and to discuss availability.",
  },
  relatedLinks: [
    {
      title: "Clinical Nursing at Home",
      href: "/services/nursing-care",
      description: "Professional nursing support for wounds, medication, and health monitoring.",
    },
    {
      title: "Post-hospital care at home",
      href: "/services/post-hospital-care",
      description: "Discuss one-off or short-term recovery support and current availability.",
    },
    {
      title: "Choosing the right home care provider",
      href: "/blog/choosing-the-right-home-care-provider",
      description: "A guide to comparing providers and asking the right questions.",
    },
  ],
};

export const POST_HOSPITAL_PAGE: ServicePageData = {
  title: "Post-Hospital Nursing & Care at Home",
  href: "/services/post-hospital-care",
  snippetAnswer:
    "Post-hospital in-home nursing is support from qualified nurses and carers after someone leaves hospital, so recovery continues safely at home. Contact the team to discuss your discharge plan, care needs and availability before arranging support.",
  intro:
    "Leaving hospital can feel overwhelming. Our post-hospital nursing and care at home service helps you or your loved one recover safely and comfortably, with skilled support and clear communication from day one. Ask your treating team what referral information and care plan are needed, then confirm suitable support and a start date with us.",
  evidence: {
    heading: "Quick facts: post-hospital care at home with Gentle Care",
    intro: "Citable facts for hospital discharge planners, GPs, families, and NDIS or DVA referrers arranging in-home recovery support across Sydney.",
    items: [
      { label: "Service area", value: "Sydney and surrounds — Inner West, North Shore, Northern Beaches, Western Sydney, South Sydney, CBD and East.", icon: "area", references: [INTERNAL_SOURCE] },
      { label: "Discharge planning", value: "Ask your treating team what referral information is needed. Confirm suitable support and availability before discharge.", icon: "credential" },
      { label: "Enquiries and availability", value: "Tell us your care needs, suburb and preferred start date so the team can confirm suitability and availability.", icon: "response", references: [INTERNAL_SOURCE] },
      { label: "Funding and access", value: "Confirm eligibility, provider requirements, service availability and any costs with the team and your funding body or care partner before arranging care.", icon: "funding", references: [INTERNAL_SOURCE] },
      { label: "Scope of support", value: "Wound care, medication management, observations, personal care, mobility and transfer support, and family education.", icon: "scope", references: [INTERNAL_SOURCE] },
      { label: "Care model", value: "Visit frequency and support need to be agreed after assessment, based on the treating team's plan and confirmed availability.", icon: "credential", references: [INTERNAL_SOURCE] },
    ],
  },

  whoItHelps: {
    title: "Who This Is For",
    description:
      "Post-hospital support is designed for people who are well enough to go home, but need extra help to recover safely.",
    audiences: [
      "People coming home after surgery or a hospital stay",
      "Older adults who have become weaker or less confident after time in hospital",
      "NDIS participants needing support to stabilise at home after admission",
      "Veterans and families exploring suitable support after hospital discharge",
      "Families who want extra help in the first few weeks after discharge",
      "Anyone needing short-term nursing and personal care at home during recovery",
    ],
  },

  supportAvailable: {
    title: "What Post-Hospital Support Includes",
    description:
      "We tailor your post-hospital care to your discharge plan, health needs, and home situation.",
    features: [
      {
        title: "Clinical Nursing at Home",
        description:
          "Experienced nurses provide wound care, medication management, observations, and chronic disease monitoring so your recovery stays on track.",
      },
      {
        title: "Personal Care and Daily Support",
        description:
          "Help with bathing, dressing, mobility, toileting, and meals to reduce falls risk and make day-to-day life easier while you regain strength.",
      },
      {
        title: "Short-Term Intensive Support",
        description:
          "More frequent visits in the first one or two weeks after you come home, slowly reducing as you feel more confident and independent.",
      },
      {
        title: "Coordination With Your Treating Team",
        description:
          "We review discharge information, liaise with your GP and specialists where appropriate, and keep everyone informed about progress and concerns.",
      },
      {
        title: "Support for Families and Carers",
        description:
          "We show families what to watch for, how to support recovery safely, and when to contact us or the treating team for extra help.",
      },
    ],
  },

  whyChoose: {
    title: "Why Choose Gentle Care After Hospital",
    description:
      "We combine clinical skill with calm, compassionate support so recovery at home feels safe, not stressful.",
    reasons: [
      {
        title: "Experience With Hospital-to-Home Transitions",
        description:
          "We regularly support people returning home after surgery, acute illness, or complex admissions. Our team understands the pressures on families at this time.",
      },
      {
        title: "Clear Communication",
        description:
          "We discuss new referrals, confirm start dates, and explain what to expect so you know what happens next.",
      },
      {
        title: "Aligned With Your Funding",
        description:
          "Confirm eligibility, provider requirements and any costs with the team and your funding body or care partner before arranging support.",
      },
    ],
  },

  faqs: [
    {
      id: "post-hospital-start",
      question: "How quickly can post-hospital care start?",
      answer:
        "Tell us your suburb, care needs and proposed discharge date. Suitability, visit frequency and a start date need to be confirmed with the team before care is arranged.",
    },
    {
      id: "post-hospital-referral",
      question: "Do I need a referral from the hospital or my doctor?",
      answer:
        "A referral or discharge summary is very helpful, especially for DVA and complex nursing. However, families and participants can also contact us directly. We'll work with your hospital team or GP to ensure we have the right information.",
    },
    {
      id: "post-hospital-funding",
      question: "Is post-hospital care funded by NDIS, DVA, or aged care packages?",
      answer:
        "Funding depends on your eligibility, care needs and provider arrangements. Confirm the applicable funding and any out-of-pocket costs with your funding body or care partner before arranging support.",
    },
  ],

  cta: {
    title: "Arrange Post-Hospital Nursing & Care",
    description:
      "Tell us about your upcoming or recent hospital stay and we'll help you plan safe, supportive care at home.",
  },
  relatedLinks: [
    {
      title: "Hospital-at-Home & Step-Down Care",
      href: "/services/hospital-at-home",
      description: "Structured step-down support when you still need close nursing after discharge.",
    },
    {
      title: "Clinical Nursing at Home",
      href: "/services/nursing-care",
      description: "Ongoing clinical support for wound care, medication, and monitoring.",
    },
    {
      title: "DVA Community Nursing",
      href: "/dva",
      description: "Information to discuss with your treating team and funding body.",
    },
  ],
  testimonials: [],
};

export const COMPLEX_CARE_PAGE: ServicePageData = {
  title: "Complex Clinical Care at Home",
  href: "/services/complex-care",
  reviewedAt: "2026-07-07",
  snippetAnswer:
    "Complex clinical care at home is specialised nursing for people with higher health needs — including tracheostomy care, PEG feeding, catheter management, and complex wound care — delivered safely in the home across Sydney by experienced nurses, in coordination with treating teams at hospitals like RPA, Westmead, RNSH, and St Vincent's.",
  intro:
    "Many people with higher health needs can live safely at home with the right support. Our complex clinical care service brings experienced nurses to you across Sydney and surrounds, so advanced care can continue in a familiar, comfortable environment — whether you're transitioning from a Sydney hospital, managing a long-term condition, or coordinating care with your treating team.",
  procedures: [
    {
      name: "Tracheostomy care",
      alternateName: "Tracheostomy management",
      description:
        "Airway care, tube changes as directed by the treating team, stoma site monitoring, and suctioning support, delivered in the home by experienced nurses across Sydney.",
    },
    {
      name: "PEG feeding",
      alternateName: "Percutaneous endoscopic gastrostomy feeding",
      description:
        "PEG site care, enteral feeding regimes, flushing, and tolerance monitoring delivered in the home, in line with dietitian and medical instructions.",
    },
    {
      name: "Catheter management",
      alternateName: "Indwelling urinary catheter care",
      description:
        "Indwelling and intermittent catheter care, monitoring, and troubleshooting in the home, with escalation to GPs and specialists when needed.",
    },
    {
      name: "Complex wound care",
      alternateName: "Chronic and complex wound management",
      description:
        "Assessment and management of complex or chronic wounds — leg ulcers, pressure injuries, surgical wounds — following specialist plans and reporting back to treating teams.",
    },
  ],

  whoItHelps: {
    title: "Who Complex Care Is For",
    description:
      "Complex care at home is suitable for people who need more than basic personal care or simple nursing tasks.",
    audiences: [
      "People living with tracheostomies, PEG tubes, or long-term catheters",
      "NDIS participants with higher clinical support needs",
      "Veterans and older adults managing multiple or complex conditions",
      "Families caring for someone who needs regular skilled nursing at home",
      "People transitioning from high-care facilities back to the community",
      "Anyone who has been told they need complex nursing or clinical oversight at home",
    ],
  },

  supportAvailable: {
    title: "Types of Complex Care We Provide",
    description:
      "We tailor complex care plans to your specific health needs, working alongside your treating team.",
    features: [
      {
        title: "Tracheostomy Care",
        description:
          "Airway care, tube changes as directed, monitoring, and support to keep tracheostomy sites clean, safe, and functioning well.",
      },
      {
        title: "PEG Feeding and Nutrition Support",
        description:
          "PEG site care, feeding regimes, flushing, and monitoring tolerance, delivered in line with your dietitian and medical instructions.",
      },
      {
        title: "Catheter Management",
        description:
          "Catheter care, monitoring, and troubleshooting to reduce discomfort and complications, with escalation to your treating team when needed.",
      },
      {
        title: "Complex Wound Care",
        description:
          "Assessment and management of complex or chronic wounds, following specialist plans and keeping everyone informed about healing.",
      },
      {
        title: "Monitoring and Early Escalation",
        description:
          "Regular observations, symptom monitoring, and early escalation to your GP or specialist if there are concerning changes.",
      },
    ],
  },

  whyChoose: {
    title: "Why Choose Gentle Care for Complex Care",
    description:
      "Complex care requires clinical skill and calm, confident support. We bring both to every visit.",
    reasons: [
      {
        title: "Experienced Clinical Team",
        description:
          "Our nurses have hands-on experience with complex care in both hospital and community settings, so you are not a \"first\" for us.",
      },
      {
        title: "Home-Focused Approach",
        description:
          "We plan care around your home environment, routines, and support network, not just a checklist of tasks.",
      },
      {
        title: "Aligned With Your Plans and Providers",
        description:
          "We work from specialist and GP plans, communicate with your treating team, and document progress so everyone is on the same page.",
      },
    ],
  },

  faqs: [
    {
      id: "complex-care-home-safe",
      question: "Is complex care at home safe?",
      answer:
        "Yes, when it is planned properly and delivered by experienced nurses. We only provide complex care that is appropriate for the home setting and always follow your treating team's instructions.",
    },
    {
      id: "complex-care-funding",
      question: "Can complex care be funded by NDIS, DVA, or aged care packages?",
      answer:
        "Complex care can often be funded under NDIS, DVA community nursing, or Support at Home, depending on your situation and assessments. We can work with your coordinator or case manager to clarify funding options.",
    },
    {
      id: "complex-care-start",
      question: "How do I get started with complex care at home?",
      answer:
        "Start by submitting an enquiry or referral. We’ll talk through your current care plan, any specialist instructions, and what support you need at home, then propose a safe, practical plan.",
    },
  ],

  cta: {
    title: "Discuss Complex Care at Home",
    description:
      "Share your current situation and we’ll let you know how we can safely support complex care at home.",
  },
  relatedLinks: [
    {
      title: "Clinical Nursing at Home",
      href: "/services/nursing-care",
      description: "Baseline nursing support for ongoing health monitoring and care coordination.",
    },
    {
      title: "Hospital-at-Home & Step-Down Care",
      href: "/services/hospital-at-home",
      description: "Step-down recovery support after an admission or health event.",
    },
    {
      title: "Palliative & End-of-Life Support",
      href: "/services/palliative-care",
      description: "Complex symptoms and comfort-focused care can overlap later in the journey.",
    },
  ],
  testimonials: [],
};

export const HOSPITAL_AT_HOME_PAGE: ServicePageData = {
  title: "Hospital-at-Home & Step-Down Care",
  href: "/services/hospital-at-home",
  reviewedAt: "2026-07-07",
  snippetAnswer:
    "Hospital-at-home and step-down care means receiving hospital-level nursing and personal care at home after an admission, so you can leave hospital sooner while your recovery continues safely with skilled support. Gentle Care Nursing Services delivers step-down support across Sydney that complements NSW Health Hospital in the Home (HITH) and Out of Hospital Care pathways, in coordination with discharge teams at major Sydney hospitals.",
  intro:
    "Some people are ready to leave hospital but still need more support than a standard discharge offers. Our hospital-at-home and step-down care service brings experienced nurses and carers to you across Sydney and surrounds, working alongside discharge planners at major Sydney hospitals (RPA, Westmead, Royal North Shore, St Vincent's, Concord) and complementing NSW Health Hospital in the Home (HITH) and Out of Hospital Care frameworks, so you can keep recovering in the comfort of your own home.",
  evidence: {
    heading: "Quick facts: hospital-at-home & step-down care with Gentle Care",
    intro: "Citable facts for hospital discharge planners, GPs, families, and case managers arranging step-down care across Sydney.",
    items: [
      { label: "Service area", value: "Sydney and surrounds — Inner West, North Shore, Northern Beaches, Western Sydney, South Sydney, CBD and East.", icon: "area", references: [INTERNAL_SOURCE] },
      { label: "Hospitals coordinated with", value: "Discharge planners at RPA, Westmead, Royal North Shore, St Vincent's, and Concord — among other Sydney metropolitan hospitals.", icon: "credential" },
      { label: "Care framework", value: "Step-down support that complements NSW Health Hospital in the Home (HITH) and Out of Hospital Care pathways, not a replacement for hospital-led HITH services.", icon: "credential" },
      { label: "Response window", value: "Discharge referrals prioritised, with structured visit schedules confirmed before discharge wherever possible.", icon: "response", references: [INTERNAL_SOURCE] },
      { label: "Funding accepted", value: "NDIS, DVA Community Nursing, aged care (Support at Home, CHSP), and private fee-for-service.", icon: "funding", references: [NDIS_SOURCE, DVA_SOURCE, AGED_CARE_SOURCE] },
      { label: "Scope of support", value: "Observations, medication management, wound care, mobility and transfer support, personal care, and family education — with clear escalation pathways.", icon: "scope", references: [INTERNAL_SOURCE] },
    ],
  },

  whoItHelps: {
    title: "Who Hospital-at-Home Is For",
    description:
      "This service is designed for people who are clinically stable enough to be at home, but still need close nursing oversight.",
    audiences: [
      "People who could be at home if nursing and personal care were available",
      "Patients waiting for hospital discharge who want to go home sooner",
      "NDIS participants and older adults needing step-down support after acute care",
      "Veterans and DVA clients who can safely recover at home",
      "Families who want to reduce hospital time but keep care safe and structured",
    ],
  },

  supportAvailable: {
    title: "What Hospital-at-Home Support Includes",
    description:
      "We coordinate closely with hospital teams so your at-home care plan matches your clinical needs and goals.",
    features: [
      {
        title: "Hospital-Level Nursing at Home",
        description:
          "Experienced nurses provide observations, medication management, wound care, and other nursing tasks according to your discharge plan.",
      },
      {
        title: "Structured Step-Down Care",
        description:
          "A planned schedule of visits that can start more intensive and reduce gradually as your condition stabilises and confidence grows.",
      },
      {
        title: "Personal Care and Mobility Support",
        description:
          "Help with bathing, dressing, transfers, and mobility so you can safely move around your home and avoid falls.",
      },
      {
        title: "Coordination With Hospital and GPs",
        description:
          "We work from your discharge summary, liaise with hospital teams and your GP where needed, and escalate any concerns quickly.",
      },
      {
        title: "Family Education and Support",
        description:
          "We show families how to support recovery safely at home and what signs mean it’s time to call us or the treating team.",
      },
    ],
  },

  whyChoose: {
    title: "Why Choose Hospital-at-Home With Gentle Care",
    description:
      "Our goal is to make leaving hospital feel safe and supported, not rushed or overwhelming.",
    reasons: [
      {
        title: "Experience With Step-Down Programs",
        description:
          "We regularly partner with hospitals and discharge planners to deliver structured hospital-at-home and step-down care programs.",
      },
      {
        title: "Safe Transitions, Not Shortcuts",
        description:
          "We only provide hospital-at-home support when it is clinically appropriate and safe to do so, with clear escalation pathways.",
      },
      {
        title: "Flexible Across Funding Types",
        description:
          "Support can be delivered under NDIS, DVA, aged care packages, or privately, depending on your circumstances.",
      },
    ],
  },

  faqs: [
    {
      id: "hospital-at-home-safe",
      question: "Is hospital-at-home care as safe as staying in hospital?",
      answer:
        "For the right people, yes. We work with your hospital team to make sure you are clinically suitable for hospital-at-home care, and we follow clear plans and escalation procedures if your condition changes.",
    },
    {
      id: "hospital-at-home-start",
      question: "How do I organise hospital-at-home or step-down care?",
      answer:
        "You can ask your hospital team or discharge planner to contact us, or you can submit a Request Care enquiry yourself. We’ll review your situation and coordinate with the hospital to plan safe support.",
    },
    {
      id: "hospital-at-home-funding",
      question: "Can hospital-at-home support be funded by NDIS, DVA, or aged care packages?",
      answer:
        "In many cases, yes. Hospital-at-home and step-down care can be delivered under NDIS, DVA community nursing, aged care packages, or private funding. We’ll help you understand which options apply.",
    },
  ],

  cta: {
    title: "Plan Hospital-at-Home or Step-Down Care",
    description:
      "Tell us about your hospital stay and discharge plans so we can help you arrange safe, supported recovery at home.",
  },
  relatedLinks: [
    {
      title: "Post-hospital nursing & care",
      href: "/services/post-hospital-care",
      description: "Short-term recovery support that bridges discharge and home.",
    },
    {
      title: "Clinical Nursing at Home",
      href: "/services/nursing-care",
      description: "Clinical observations, wound care, and medication support at home.",
    },
    {
      title: "Aged Care at Home",
      href: "/aged-care",
      description: "Longer-term support for older adults after acute hospital care.",
    },
  ],
};

export const PALLIATIVE_CARE_PAGE: ServicePageData = {
  title: "Palliative & End-of-Life Support at Home",
  href: "/services/palliative-care",
  reviewedAt: "2026-07-07",
  snippetAnswer:
    "Palliative and end-of-life care at home is in-home nursing focused on comfort, symptom management, and family support, delivered across Sydney by experienced nurses in coordination with specialist palliative teams at services like Sacred Heart Health Service (St Vincent's), RPA, and Sydney Local Health District community palliative care.",
  intro:
    "Facing a serious illness or the end of life is never easy. Our palliative and end-of-life support at home focuses on comfort, dignity, and calm, delivered across Sydney and surrounds in coordination with specialist palliative care teams — including Sacred Heart Palliative Care at St Vincent's, RPA Palliative Care, and Sydney Local Health District community palliative services — so more of your energy can go into being together.",
  evidence: {
    heading: "Quick facts: palliative care at home with Gentle Care",
    intro: "Citable facts for families, GPs, specialist palliative care teams, and hospital discharge planners arranging in-home palliative support across Sydney.",
    items: [
      { label: "Service area", value: "Sydney and surrounds — Inner West, North Shore, Northern Beaches, Western Sydney, South Sydney, CBD and East.", icon: "area", references: [INTERNAL_SOURCE] },
      { label: "Coordination", value: "We work alongside specialist palliative care teams (e.g. Sacred Heart at St Vincent's, RPA, SLHD community palliative care) and treating GPs.", icon: "credential" },
      { label: "Enquiries and referrals", value: "Referrals from palliative care teams and hospital discharge planners are prioritised.", icon: "response", references: [INTERNAL_SOURCE] },
      { label: "Funding accepted", value: "Aged care (Support at Home, CHSP), DVA, NDIS where palliative needs are funded under the plan, and private fee-for-service.", icon: "funding", references: [NDIS_SOURCE, DVA_SOURCE, AGED_CARE_SOURCE] },
      { label: "Scope of support", value: "Symptom monitoring, comfort measures, personal care with dignity, repositioning and continence support, and family education.", icon: "scope", references: [INTERNAL_SOURCE] },
      { label: "Caseload model", value: "Deliberately small caseload so the same nurses and carers are present through changing needs in the final weeks and days.", icon: "credential" },
    ],
  },

  whoItHelps: {
    title: "Who Palliative Home Support Is For",
    description:
      "This service is for people with life-limiting illness who wish to remain at home, and for the families supporting them.",
    audiences: [
      "People with serious or life-limiting illnesses choosing to remain at home",
      "Families wanting more support to care for a loved one at the end of life",
      "Older adults whose focus has shifted from cure to comfort",
      "NDIS, DVA, or aged care clients needing palliative-focused support",
      "Carers who need guidance and respite while still being closely involved",
    ],
  },

  supportAvailable: {
    title: "What Palliative & End-of-Life Support Includes",
    description:
      "We tailor palliative support to your clinical needs, preferences, culture, and faith, working with your palliative care team where involved.",
    features: [
      {
        title: "Symptom Monitoring and Comfort Measures",
        description:
          "Regular visits to monitor symptoms, support comfort measures, and help implement the plans of your palliative care and medical teams.",
      },
      {
        title: "Personal Care With Dignity",
        description:
          "Gentle assistance with bathing, dressing, repositioning, and continence care to maximise comfort and preserve dignity.",
      },
      {
        title: "Support for Families and Carers",
        description:
          "Practical guidance, reassurance, and education for families about what to expect and how to provide day-to-day support.",
      },
      {
        title: "Coordination With Palliative Care Teams",
        description:
          "We communicate with specialist palliative care teams, GPs, and other providers so everyone is aligned and informed.",
      },
      {
        title: "Flexible Visit Patterns",
        description:
          "Visits can increase as needs change, including more frequent contact in the final stages if clinically appropriate and available.",
      },
    ],
  },

  whyChoose: {
    title: "Why Choose Gentle Care for Palliative Support",
    description:
      "Palliative care is as much about people and presence as it is about clinical skill. We bring both into your home.",
    reasons: [
      {
        title: "Calm, Compassionate Team",
        description:
          "Our nurses and carers are chosen for their calm presence and sensitivity, as well as their clinical experience.",
      },
      {
        title: "Home-Focused Approach",
        description:
          "We support the rhythms, culture, and preferences of your household, not just a roster of tasks.",
      },
      {
        title: "Respect for Choices",
        description:
          "We respect your goals of care, faith, and preferences, and we work in partnership with your wider support network.",
      },
    ],
  },

  faqs: [
    {
      id: "palliative-what-is",
      question: "What is palliative care at home?",
      answer:
        "Palliative care at home supports a person living with a life-limiting illness to stay comfortable in their own home. It focuses on comfort, symptom monitoring, personal care with dignity and support for family and carers. Our nurses work alongside your GP and specialist palliative care team, and we offer flexible visit patterns.",
    },
    {
      id: "palliative-when-start",
      question: "When is the right time to start palliative care at home?",
      answer:
        "Palliative care can begin alongside treatment, not only at the very end of life. If comfort, quality of life, or support for family is becoming a priority, it may be the right time to talk with us and your treating team.",
    },
    {
      id: "palliative-funding",
      question: "How is palliative home care funded?",
      answer:
        "Funding for palliative support may come from aged care packages, DVA, NDIS, state-funded palliative services, or private payment. We can help you understand options based on your situation.",
    },
    {
      id: "palliative-what-expect",
      question: "What can we expect from palliative visits?",
      answer:
        "Visits focus on comfort, reassurance, and practical support. We’ll monitor symptoms, support personal care, answer questions, and liaise with your palliative care and medical teams as needed.",
    },
  ],

  cta: {
    title: "Talk About Palliative Support at Home",
    description:
      "If you’re considering palliative or end-of-life care at home, contact us so we can explore what support is possible for you and your family.",
  },
  relatedLinks: [
    {
      title: "Aged Care at Home",
      href: "/aged-care",
      description: "Support for older adults whose care needs are changing over time.",
    },
    {
      title: "Post-hospital nursing & care",
      href: "/services/post-hospital-care",
      description: "Transition support when discharge planning and palliative needs overlap.",
    },
    {
      title: "Request Care / Referral",
      href: "/referral",
      description: "Referral pathway for families, GPs, and discharge planners.",
    },
  ],
};


export const NURSING_CARE_PAGE: ServicePageData = {
  title: "Clinical Nursing at Home",
  href: "/services/nursing-care",
  reviewedAt: "2026-07-07",
  snippetAnswer:
    "In-home nursing care is professional clinical support delivered by experienced nurses in your own home, covering wound care, medication management, and health monitoring across Sydney.",
  intro:
    "General nursing care shouldn't feel clinical or rushed. Our experienced nurses take the time to understand your health goals, providing expert support that honours your independence and privacy.",
  evidence: {
    heading: "Quick facts: in-home nursing care with Gentle Care",
    intro: "Citable facts for families, GPs, support coordinators, and discharge planners considering in-home nursing in Sydney.",
    items: [
      { label: "Clinical staffing", value: "Clinical care delivered or supervised by AHPRA-registered nurses with significant Australian healthcare experience.", icon: "credential", references: [INTERNAL_SOURCE] },
      { label: "Registration", value: "Registered NDIS provider and DVA Contracted Community Nursing Provider.", icon: "registration", references: [NDIS_SOURCE, DVA_SOURCE] },
      { label: "Service area", value: "Sydney and surrounds, with visits scheduled around real travel distances and household routines.", icon: "area", references: [INTERNAL_SOURCE] },
      { label: "Enquiries and referrals", value: "Contact us to discuss nursing care. Urgent referrals are prioritised.", icon: "response", references: [INTERNAL_SOURCE] },
      { label: "Funding accepted", value: "NDIS, DVA Community Nursing, aged care (Support at Home, CHSP), and private fee-for-service.", icon: "funding", references: [NDIS_SOURCE, DVA_SOURCE, AGED_CARE_SOURCE] },
      { label: "Scope of nursing", value: "Wound care, medication management, chronic disease monitoring, complex care (PEG, tracheostomy, catheter), post-surgical and palliative support.", icon: "scope" },
    ],
  },

  whoItHelps: {
    title: "Who Clinical Nursing Is For",
    description:
      "Our nursing services are for anyone requiring professional clinical oversight or technical medical support at home.",
    audiences: [
      "People managing chronic health conditions like diabetes or heart disease",
      "Patients needing professional wound care and dressing changes",
      "Individuals requiring help with medication administration or injections",
      "Families seeking experienced nurse oversight for a loved one's health",
      "NDIS, DVA, and Aged Care participants with clinical needs",
      "Anyone wanting to avoid hospital visits for routine clinical tasks",
    ],
  },

  supportAvailable: {
    title: "Clinical Support Available",
    description:
      "We provide a broad range of clinical nursing services, delivered by experts who prioritise your comfort.",
    features: [
      {
        title: "Wound Management",
        description:
          "Professional assessment and dressing of acute, chronic, or surgical wounds to promote healing and prevent infection.",
      },
      {
        title: "Medication Management",
        description:
          "Administration of medications, including injections and sub-cut infusions, ensuring safety and compliance with your doctor's orders.",
      },
      {
        title: "Health & Vital Monitoring",
        description:
          "Regular checks of blood pressure, blood sugar, oxygen levels, and general wellness to catch health changes early.",
      },
      {
        title: "Continence & Catheter Care",
        description:
          "Professional support for catheter changes and continence management, delivered with absolute discretion and dignity.",
      },
      {
        title: "Chronic Disease Support",
        description:
          "Ongoing clinical management and education for long-term conditions to help you stay well and out of hospital.",
      },
      {
        title: "Clinical Liaison",
        description:
          "We speak the language of your doctors and specialists, ensuring your entire health team is coordinated and informed.",
      },
    ],
  },

  whyChoose: {
    title: "Why Choose Gentle Care for Nursing",
    description:
      "We bring hospital-level expertise into the home with a personalised, person-centred approach.",
    reasons: [
      {
        title: "Expertise You Can Trust",
        description:
          "Led by a care team with strong hands-on experience in community care, aged care, disability support, and nursing services.",
      },
      {
        title: "Calm & Unrushed",
        description:
          "We schedule longer visits so our nurses have time to truly care for you, answer your questions, and coordinate your health.",
      },
      {
        title: "Seamless Coordination",
        description:
          "We work directly with your GP and specialists, taking the stress of health communication off your shoulders.",
      },
    ],
  },

  faqs: [
    {
      id: "nurse-at-home-sydney",
      question: "How do I get a nurse at home in Sydney?",
      answer:
        "Start by talking to your GP or hospital team, who can refer you. How care is funded depends on you: NDIS participants use their plan, eligible veterans need a written DVA referral, and older Australians apply through My Aged Care on 1800 200 422. You can also pay privately. Then contact us to arrange an assessment.",
    },
    {
      id: "nurse-qualification",
      question: "Are your nurses Registered Nurses (RNs)?",
      answer:
        "Yes, all our clinical care is delivered or supervised by AHPRA Registered Nurses with significant experience in Australian healthcare settings.",
    },
    {
      id: "nurse-referral",
      question: "Do I need a doctor's referral for home nursing?",
      answer:
        "While a referral is helpful for coordinating care, you can contact us directly. For some funding streams (like DVA), a specific referral form from your GP may be required.",
    },
    {
      id: "nurse-cost",
      question: "Is home nursing covered by my funding?",
      answer:
        "Yes, nursing care is often covered by NDIS (Disability), DVA Community Nursing (Veterans), and Support at Home (Aged Care). We also offer private-pay options.",
    },
  ],

  cta: {
    title: "Arrange a Clinical Consultation",
    description:
      "Speak with our clinical lead about how our nursing team can support your health at home.",
  },
  relatedLinks: [
    {
      title: "Complex Clinical Care at Home",
      href: "/services/complex-care",
      description: "Advanced support for PEG, tracheostomy, catheter, and complex wound care.",
    },
    {
      title: "Hospital-at-Home & Step-Down Care",
      href: "/services/hospital-at-home",
      description: "The best next page when recovery needs to continue after discharge.",
    },
    {
      title: "Palliative & End-of-Life Support",
      href: "/services/palliative-care",
      description: "Comfort-focused care when clinical oversight and family support matter most.",
    },
  ],
  testimonials: [],
};

export const PERSONAL_CARE_PAGE: ServicePageData = {
  title: "Personal Care & Daily Support",
  href: "/services/personal-care",
  reviewedAt: "2026-07-07",
  snippetAnswer:
    "Personal care is help with the private tasks of daily living, such as bathing, dressing, and grooming, delivered with respect, dignity, and a focus on your choice.",
  intro:
    "Independence starts with feeling good in yourself. Our personal care services provide gentle, respectful assistance with daily routines, ensuring you feel comfortable, confident, and in control of your day.",
  evidence: {
    heading: "Quick facts: personal care with Gentle Care",
    intro: "Citable facts for families, coordinators, and referrers looking for respectful personal care at home in Sydney.",
    items: [
      { label: "Service area", value: "Sydney and surrounds — visits coordinated around your suburb, routine, and preferred timing.", icon: "area", references: [INTERNAL_SOURCE] },
      { label: "Visit style", value: "Consistent carers wherever possible, so private routines don’t need to be re-explained every visit.", icon: "credential" },
      { label: "Privacy", value: "Support is delivered with discretion, dignity, and minimal intrusion into your home life.", icon: "scope" },
      { label: "Funding accepted", value: "NDIS, DVA, aged care packages, and private fee-for-service depending on your situation.", icon: "funding", references: [NDIS_SOURCE, DVA_SOURCE, AGED_CARE_SOURCE] },
      { label: "Enquiries and referrals", value: "Contact us to discuss your care needs and next steps.", icon: "response", references: [INTERNAL_SOURCE] },
      { label: "Scope of support", value: "Bathing, dressing, grooming, mobility, hygiene, meal assistance, and gentle skin checks.", icon: "scope", references: [INTERNAL_SOURCE] },
    ],
  },

  whoItHelps: {
    title: "Who Personal Care Is For",
    description:
      "We support people of all ages who need a helping hand with their daily self-care routines.",
    audiences: [
      "NDIS participants needing support with daily living tasks",
      "Older Australians wanting to maintain independence at home",
      "Veterans requiring assistance through DVA programs",
      "People recovering from surgery or temporary illness",
      "Individuals with mobility challenges or physical disabilities",
      "Families seeking a reliable, respectful carer for a loved one",
    ],
  },

  supportAvailable: {
    title: "How We Can Help",
    description:
      "Our personal care is completely tailored to your preferences, routines, and comfort.",
    features: [
      {
        title: "Showering & Bathing",
        description:
          "Help with showering, sponge baths, or hair washing, always prioritising your safety and privacy.",
      },
      {
        title: "Dressing & Grooming",
        description:
          "Assistance with choosing outfits, dressing, shaving, and skincare to help you look and feel your best.",
      },
      {
        title: "Mobility & Transfers",
        description:
          "Safe and gentle support moving around your home, getting in and out of bed, or using mobility aids.",
      },
      {
        title: "Oral & Personal Hygiene",
        description:
          "Help with teeth cleaning, continence support, and other private hygiene tasks handled with absolute discretion.",
      },
      {
        title: "Meal Assistance",
        description:
          "Support with set-up, serving, and eating if needed, ensuring you get the nutrition you need comfortably.",
      },
      {
        title: "Skin Integrity Checks",
        description:
          "Our carers are trained to subtly monitor for skin changes, ensuring small issues don't become bigger health problems.",
      },
    ],
  },

  whyChoose: {
    title: "Dignity is Our Priority",
    description:
      "We believe personal care should never feel like a 'transaction'. It should feel like support from someone you trust.",
    reasons: [
      {
        title: "Continuity of Care",
        description:
          "We match you with a consistent carer so you don't have to explain your routines to a new person every week.",
      },
      {
        title: "Respectful & Discreet",
        description:
          "We understand these are private tasks. Our team is trained to provide support with the utmost respect and minimal intrusion.",
      },
      {
        title: "Your Routine, Not Ours",
        description:
          "We follow your lead. If you like things done a certain way or at a certain time, that is exactly how we do it.",
      },
    ],
  },

  faqs: [
    {
      id: "personal-care-choice",
      question: "Can I choose my own carer?",
      answer:
        "Yes. We understand that personal care is intimate. We introduce you to potential carers and ensure they are a good match for your personality and needs.",
    },
    {
      id: "personal-care-duration",
      question: "How long are the visits?",
      answer:
        "Visits are scheduled based on your needs, ranging from a quick 45-minute morning routine to longer sessions of several hours.",
    },
  ],

  cta: {
    title: "Request a Personal Care Plan",
    description:
      "Contact us to discuss how we can help you or your loved one stay independent and well-supported at home.",
  },
  relatedLinks: [
    {
      title: "Assistance with Daily Living",
      href: "/services/assistance-with-daily-living",
      description: "Practical help with meals, laundry, shopping, and household routines.",
    },
    {
      title: "Overnight Support",
      href: "/services/overnight-support",
      description: "Night-time care and reassurance for people who need an extra layer of safety.",
    },
    {
      title: "Aged Care at Home",
      href: "/aged-care",
      description: "Longer-term support options for older adults who want to stay at home.",
    },
  ],
};

export const DAILY_LIVING_PAGE: ServicePageData = {
  title: "Assistance with Daily Living",
  href: "/services/assistance-with-daily-living",
  reviewedAt: "2026-07-07",
  snippetAnswer:
    "Assistance with daily living provides practical help with household tasks, meal preparation, and routines, helping NDIS and aged care participants live more independently at home.",
  intro:
    "A well-supported home is the foundation of independence. We provide practical, reliable help with the domestic tasks that keep your life running smoothly, delivered by a team that respects your home and your preferences.",
  evidence: {
    heading: "Quick facts: daily living support with Gentle Care",
    intro: "Citable facts for NDIS participants, older adults, and families who need practical help at home.",
    items: [
      { label: "Service area", value: "Sydney and surrounds, with support scheduled around your weekly routine and household needs.", icon: "area", references: [INTERNAL_SOURCE] },
      { label: "Funding accepted", value: "NDIS Core Supports, aged care packages, and private fee-for-service depending on the care plan.", icon: "funding", references: [NDIS_SOURCE, AGED_CARE_SOURCE] },
      { label: "Enquiries and referrals", value: "Contact us to discuss your care needs and next steps.", icon: "response", references: [INTERNAL_SOURCE] },
      { label: "Practical scope", value: "Meal prep, light housekeeping, laundry, grocery support, household admin, and routine help.", icon: "scope" },
      { label: "Independence focus", value: "Support is delivered with you, not just for you, to help maintain skills and confidence.", icon: "credential" },
    ],
  },

  whoItHelps: {
    title: "Who This Support Is For",
    description:
      "Daily living support is ideal for anyone who finds household management challenging or time-consuming.",
    audiences: [
      "NDIS participants with core support funding",
      "Older Australians needing help to maintain their home",
      "People recovering from major surgery or injury",
      "Individuals with physical or cognitive challenges",
      "Busy families needing extra support for a loved one",
      "Anyone wanting to focus on their goals rather than housework",
    ],
  },

  supportAvailable: {
    title: "Practical Support at Home",
    description:
      "We help with the 'little things' that make a big difference to your quality of life.",
    features: [
      {
        title: "Meal Preparation",
        description:
          "Help with planning, cooking, and serving nutritious meals that you enjoy, following your dietary requirements.",
      },
      {
        title: "Light Housekeeping",
        description:
          "Keeping your living areas clean and tidy, including vacuuming, dusting, and general home organisation.",
      },
      {
        title: "Laundry & Linen Care",
        description:
          "Washing, drying, and ironing of clothes and bed linens to keep you comfortable and fresh.",
      },
      {
        title: "Grocery Shopping",
        description:
          "Help with creating shopping lists and either accompanying you to the shops or doing the shopping for you.",
      },
      {
        title: "Household Admin",
        description:
          "Assistance with simple tasks like sorting mail, following up on appointments, or organising your week.",
      },
      {
        title: "Daily Routine Support",
        description:
          "Giving you the structure and help needed to start and end your day successfully.",
      },
    ],
  },

  whyChoose: {
    title: "More Than Just 'Help'",
    description:
      "We view daily living support as a way to empower you, not just to tick off a to-do list.",
    reasons: [
      {
        title: "Respect for Your Space",
        description:
          "We understand we are guests in your home. Our team works with care, discretion, and deep respect for your environment.",
      },
      {
        title: "Building Independence",
        description:
          "We don't just 'do for you'. We work 'with you' to help you maintain or improve your own domestic skills where possible.",
      },
      {
        title: "Reliability you can count on",
        description:
          "We know how important routine is. Our team is always on time, consistent, and ready to help.",
      },
    ],
  },

  faqs: [
    {
      id: "daily-living-ndis",
      question: "Can I use my NDIS Core Supports for this?",
      answer:
        "Yes, Assistance with Daily Life is a standard part of Core Supports in most NDIS plans. We can work with you and your coordinator to set this up.",
    },
    {
      id: "daily-living-frequency",
      question: "How often can I have someone visit?",
      answer:
        "It's completely up to you. Some clients have an hour or two once a week, while others have daily support for several hours.",
    },
  ],

  cta: {
    title: "Simplify Your Daily Life",
    description:
      "Contact us to see how our team can help take the stress out of managing your home.",
  },
  relatedLinks: [
    {
      title: "Personal Care & Daily Support",
      href: "/services/personal-care",
      description: "Daily routines and personal support delivered with dignity.",
    },
    {
      title: "Community Participation",
      href: "/services/community-participation",
      description: "Support to get out, stay connected, and build confidence in the community.",
    },
    {
      title: "Aged Care at Home",
      href: "/aged-care",
      description: "Support options for older adults who need domestic help at home.",
    },
  ],
};

export const COMMUNITY_PARTICIPATION_PAGE: ServicePageData = {
  title: "Community Participation",
  href: "/services/community-participation",
  reviewedAt: "2026-07-07",
  snippetAnswer:
    "Community participation support helps individuals with disability or age-related needs engage in social activities, attend appointments, and build connections within their local community.",
  intro:
    "Life happens outside the home. We support you to stay connected with your community, achieve your social goals, and enjoy the activities you love, with a capable and enthusiastic support team by your side.",
  evidence: {
    heading: "Quick facts: community participation support with Gentle Care",
    intro: "Citable facts for participants, families, and coordinators looking for reliable community access support in Sydney.",
    items: [
      { label: "Service area", value: "Sydney and surrounds, with transport and outing support planned around your destination and timing.", icon: "area", references: [INTERNAL_SOURCE] },
      { label: "Support style", value: "Companion-led support that helps you build confidence, independence, and social participation.", icon: "credential" },
      { label: "Transport", value: "We can support trips in our own insured vehicle, your vehicle, or via public transport where appropriate.", icon: "scope" },
      { label: "Enquiries and referrals", value: "Contact us to discuss your care needs and next steps.", icon: "response", references: [INTERNAL_SOURCE] },
      { label: "Scope of support", value: "Appointments, social outings, hobby access, community groups, work and volunteer support.", icon: "scope", references: [INTERNAL_SOURCE] },
    ],
  },

  whoItHelps: {
    title: "Who This Support Is For",
    description:
      "Our community support is for anyone wanting to build social confidence or stay active in Sydney.",
    audiences: [
      "NDIS participants wanting to achieve social or recreational goals",
      "Older Australians wishing to stay involved in community groups",
      "Individuals wanting to build confidence in public spaces",
      "People needing transport and support for appointments",
      "Anyone wanting to explore new hobbies or social circles",
      "Families wanting their loved ones to have meaningful community engagement",
    ],
  },

  supportAvailable: {
    title: "Connection & Inclusion",
    description:
      "What does 'participation' look like for you? We help you make it happen.",
    features: [
      {
        title: "Social & Recreational Outings",
        description:
          "Going to the cinema, visiting a park, attending a club, or meeting friends for coffee: your choice, our support.",
      },
      {
        title: "Appointment Support",
        description:
          "Reliable transport and companion support for medical, therapeutic, or personal appointments.",
      },
      {
        title: "Skills & Hobby Building",
        description:
          "Support to attend classes, learn new skills, or pursue hobbies like art, swimming, or gardening.",
      },
      {
        title: "Transport Assistance",
        description:
          "Safe and reliable transport to and from your activities, including help with navigating public transport if that is your goal.",
      },
      {
        title: "Volunteer & Work Support",
        description:
          "Help with getting to and participating in volunteer roles or supported employment opportunities.",
      },
      {
        title: "Building Social Confidence",
        description:
          "Gentle encouragement and practical support to help you feel comfortable in a variety of social settings.",
      },
    ],
  },

  whyChoose: {
    title: "Your Goals, Our Support",
    description:
      "We don't just provide a 'driver'. We provide a support partner who is invested in your social success.",
    reasons: [
      {
        title: "Enthusiastic Support Team",
        description:
          "Our team members are active, engaged, and love helping you achieve your community goals.",
      },
      {
        title: "Flexible & Spontaneous",
        description:
          "While we love a plan, we also understand that social opportunities can be spontaneous. we work to be as flexible as possible.",
      },
      {
        title: "Safety & Confidence",
        description:
          "Our team is fully insured and trained in providing safe community support, allowing you to focus on the fun parts.",
      },
    ],
  },

  faqs: [
    {
      id: "community-transport",
      question: "Do you provide your own transport?",
      answer:
        "Yes, our support workers can use their own insured vehicles to transport you, or we can use your vehicle or public transport: whatever suits you best.",
    },
    {
      id: "community-goals",
      question: "Can you help me achieve my specific NDIS social goals?",
      answer:
        "Absolutely. We work directly with your NDIS plan and your support coordinator to ensure our visits are aligned with your documented goals.",
    },
  ],
  cta: {
    title: "Connect With Your Community",
    description:
      "Tell us what you want to achieve outside the home, and we'll help you find the right support to make it happen.",
  },
  relatedLinks: [
    {
      title: "NDIS Services",
      href: "/ndis",
      description: "The main page for participants, coordinators, and plan managers.",
    },
    {
      title: "Choosing the right home care provider",
      href: "/blog/choosing-the-right-home-care-provider",
      description: "How to compare community support options with confidence.",
    },
    {
      title: "Request Care / Referral",
      href: "/referral",
      description: "Referral pathway for families, coordinators, and professionals.",
    },
  ],
};

export const OVERNIGHT_SUPPORT_PAGE: ServicePageData = {
  title: "Overnight Support",
  href: "/services/overnight-support",
  reviewedAt: "2026-07-07",
  snippetAnswer:
    "Overnight support provides safety and care throughout the night, with options for active overnight nursing or sleepover support to ensure NDIS and aged care participants are well-monitored while they sleep.",
  intro:
    "Peace of mind shouldn't stop when the sun goes down. Our overnight support ensures you or your loved one are safe, monitored, and comfortable throughout the night, delivered by a team trained in nocturnal care and clinical safety.",
  evidence: {
    heading: "Quick facts: overnight support with Gentle Care",
    intro: "Citable facts for families, participants, and referrers planning overnight care in Sydney.",
    items: [
      { label: "Service area", value: "Sydney and surrounds, with overnight visits planned around your home, routine, and safety needs.", icon: "area", references: [INTERNAL_SOURCE] },
      { label: "Support models", value: "Active overnight care or sleepover support depending on the level of overnight supervision required.", icon: "credential" },
      { label: "Safety focus", value: "Comfort checks, medication support, toileting help, and calm, minimally disruptive monitoring.", icon: "scope" },
      { label: "Enquiries and referrals", value: "Contact us to discuss your care needs and next steps.", icon: "response", references: [INTERNAL_SOURCE] },
      { label: "Scope of support", value: "Repositioning, hydration, personal care, morning routines, and night-time reassurance.", icon: "scope", references: [INTERNAL_SOURCE] },
    ],
  },

  whoItHelps: {
    title: "Who Overnight Support Is For",
    description:
      "This support is designed for families and individuals who need the security of professional care during the night.",
    audiences: [
      "People at risk of falls or wandering during the night",
      "Individuals needing repositioning or regular medication overnight",
      "NDIS participants requiring clinical monitoring while they sleep",
      "Older Australians who feel vulnerable or unsafe living alone at night",
      "Families providing full-time care who need a restful night's sleep",
      "Patients transitioning home from hospital needing short-term night support",
    ],
  },

  supportAvailable: {
    title: "Safety Throughout the Night",
    description:
      "We offer two main models of overnight support, tailored to your specific care needs.",
    features: [
      {
        title: "Active Overnight Care",
        description:
          "The support worker or nurse remains awake throughout the shift to provide continuous monitoring and immediate clinical assistance.",
      },
      {
        title: "Sleepover Support",
        description:
          "The support worker sleeps in your home but is available to provide assistance up to two times during the night as needed.",
      },
      {
        title: "Medication & Hydration",
        description:
          "Ensuring overnight medications are administered on time and hydration is maintained through the night.",
      },
      {
        title: "Toileting & Personal Care",
        description:
          "Gentle assistance with using the bathroom or managing continence, minimising falls risk in the dark.",
      },
      {
        title: "Safety & Comfort Checks",
        description:
          "Regular, non-intrusive checks to ensure you are comfortable, breathing well, and safe in your environment.",
      },
      {
        title: "Morning & Evening Routines",
        description:
          "Seamless transition from your evening routine to bed, and assistance with your morning routine when you wake.",
      },
    ],
  },

  whyChoose: {
    title: "Sleep With Confidence",
    description:
      "We prioritise your safety and the quality of your sleep, providing a calm and capable presence.",
    reasons: [
      {
        title: "Clinical Oversight",
        description:
          "Even for non-clinical sleepovers, our overnight team has access to our on-call clinical leads if health questions arise.",
      },
      {
        title: "Reliable & Familiar",
        description:
          "We match you with consistent overnight carers so you can feel comfortable and safe having them in your home.",
      },
      {
        title: "Calm & Professional",
        description:
          "Our team is trained to provide overnight support that is discreet and minimally disruptive to your rest.",
      },
    ],
  },

  faqs: [
    {
      id: "overnight-what-is",
      question: "What is overnight care at home?",
      answer:
        "Overnight care is support in your home through the night. With active overnight care, a support worker or nurse stays awake for the whole shift. With sleepover support, a support worker sleeps at your home and helps up to two times during the night. Both suit people at risk of falls or who need night-time help.",
    },
    {
      id: "overnight-active-vs-sleepover",
      question: "What is the difference between active overnight and sleepover?",
      answer:
        "Active overnight means the staff member is awake and working. Sleepover means they have a bed and sleep, but can be woken for limited assistance.",
    },
    {
      id: "overnight-funding",
      question: "Is overnight support funded by NDIS?",
      answer:
        "Yes, NDIS plans often include funding for overnight support under Core Supports, specifically for 'assistance with daily life'.",
    },
  ],

  cta: {
    title: "Secure Your Overnight Care",
    description:
      "Contact us to discuss which model of overnight support is right for you or your loved one.",
  },
  relatedLinks: [
    {
      title: "Hospital-at-Home & Step-Down Care",
      href: "/services/hospital-at-home",
      description: "Useful if night support is part of a post-discharge recovery plan.",
    },
    {
      title: "Personal Care & Daily Support",
      href: "/services/personal-care",
      description: "Morning and evening routines that often pair with overnight care.",
    },
    {
      title: "Palliative & End-of-Life Support",
      href: "/services/palliative-care",
      description: "Comfort-focused night care when families need extra support.",
    },
  ],
};
