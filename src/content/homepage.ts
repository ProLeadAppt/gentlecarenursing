/**
 * Homepage content: Gemma's simplified brief, 2026-06-10.
 * Kept lean: just the 5 sections the homepage actually renders.
 * Removed 2026-06-10: REASSURANCE_SECTION, HOMEPAGE_LOCAL_PROOF, WHO_WE_HELP,
 *   WHY_DIFFERENT, HOMEPAGE_SERVICES_IMAGE, PROCESS_STEPS, REFERRAL_PROFESSIONALS,
 *   GET_IN_TOUCH, HOMEPAGE_EVIDENCE, HOMEPAGE_INLINE_CTAS, HOMEPAGE_FINAL_CTA,
 *   HOMEPAGE_FAQ, HOMEPAGE_AREAS, HOMEPAGE_STATS: all dead from the
 *   pre-brief 9-section homepage.
 */

export const HOMEPAGE_HERO = {
  // Simplified per Gemma's brief 2026-06-10: drop eyebrow, single statement.
  eyebrow: undefined,
  /** Two-part editorial headline. No entrance animation on the homepage. */
  headlineSegments: [
    "Personalised in-home nursing",
    " and support across Sydney",
  ] as const,
  subheadline:
    "NDIS Registered · DVA Contracted · Aged Care Support",
  /** User-selected AI illustration. The people and setting are fictional. */
  heroImageSrc: "/images/homepage-care-conversation-v4.webp",
  // Premium homepage: natural aspect ratio, no object-cover crop. Keep the
  // sizes contract aligned with homepage.css container, gaps and breakpoints.
  heroImageSizes: "(min-width: 90rem) 39.75rem, (min-width: 62.5rem) calc(50vw - 5.25rem), (min-width: 47.5rem) calc(50vw - 3rem), (min-width: 22.5rem) calc(100vw - 2.5rem), calc(100vw - 2.25rem)",
  heroImageAlt:
    "A woman in burgundy scrubs and an older woman talking together on a sofa.",
} as const;

/** Section 2: Who we support (4-tile, Gemma's exact list) */
export const WHO_WE_SUPPORT = {
  title: "Who we support",
  items: [
    {
      label: "NDIS participants",
      href: "/ndis",
      description:
        "Registered NDIS provider for in-home care, daily personal activities, community access, and high intensity supports.",
    },
    {
      label: "DVA clients",
      href: "/dva",
      description:
        "Community nursing and in-home support for eligible veterans and their families, subject to DVA eligibility and clinical assessment.",
    },
    {
      label: "Aged Care clients",
      href: "/aged-care",
      description:
        "Support to remain safe and comfortable at home, with personal care, nursing, companionship, transport, respite, and post-hospital recovery.",
    },
    {
      label: "Private clients",
      // Existing self-funded service page, verified against PRIVATE_NURSING_PAGE.
      href: "/private-nursing",
      description:
        "Self-funded, personalised in-home nursing and care tailored to your needs and circumstances.",
    },
  ] as const,
} as const;

/** Section 3: Our services (Gemma's exact 6) */
export const OUR_SERVICES = {
  title: "Our services",
  subtitle:
    "Practical, personalised in-home care delivered with skill and warmth.",
  items: [
    {
      label: "Clinical Nursing",
      href: "/services/nursing-care",
      description:
        "Skilled nursing care at home, delivered with calm communication and attention to detail.",
    },
    {
      label: "Personal care",
      href: "/services/personal-care",
      description: "Daily living support with dignity and respect.",
    },
    {
      label: "Complex care",
      href: "/services/complex-care",
      description: "High-intensity and ongoing support for complex needs.",
    },
    {
      label: "Overnight support",
      href: "/services/overnight-support",
      description: "Active or passive overnight care so families can rest.",
    },
    {
      label: "Post-hospital support",
      href: "/services/post-hospital-care",
      description: "Safe recovery at home after a hospital stay.",
    },
    {
      label: "Community participation",
      href: "/services/community-participation",
      description: "Support to get out, connect, and take part in your community.",
    },
  ] as const,
} as const;

/** Homepage FAQ. Answers reuse published FAQ copy. No prices or outcome claims. */
export const HOMEPAGE_FAQS = [
  {
    id: "registered-provider",
    question: "Are you a registered NDIS and DVA provider?",
    answer:
      "Yes. Gentle Care Nursing Services is a fully registered NDIS provider and a DVA Contracted Community Nursing Provider, supporting eligible Veteran Card holders with clinically required nursing and personal care at home in Sydney. We meet the quality and safety standards set by the NDIS Quality and Safeguards Commission and the Department of Veterans' Affairs.",
  },
  {
    id: "what-services",
    question: "What services does Gentle Care Nursing Services provide?",
    answer:
      "Gentle Care Nursing Services provides in-home nursing and personal care across Sydney, including community nursing, post-hospital care, complex care, palliative care, wound care, medication management, personal care, and overnight support. Care is funded through NDIS, DVA Community Nursing, aged care (Support at Home and CHSP), and private payment, and is delivered by AHPRA-registered nurses and experienced care professionals.",
  },
  {
    id: "service-areas",
    question: "What areas in Sydney do you service?",
    answer:
      "Gentle Care Nursing Services provides in-home nursing and personal care across the Lower North Shore, Hunters Hill and surrounding areas, the Inner West, and the Eastern Suburbs. Served suburbs include Randwick, Bondi, Sydney CBD and Surry Hills in the Eastern Suburbs, and Ashfield, Homebush and Croydon in the Inner West. If you are not sure whether we cover your suburb, please call 1300 004 267 and our team will confirm.",
  },
  {
    id: "how-start",
    question: "How do I get started with Gentle Care Nursing Services?",
    answer:
      "To start with Gentle Care Nursing Services, submit an enquiry through our Request Care form, or contact us by phone or email. Our team will discuss your care needs and next steps with you. Urgent referrals from hospitals and coordinators are prioritised.",
  },
] as const;

/** Section 4: Why choose Gentle Care (Gemma's exact bullets) */
export const WHY_CHOOSE = {
  title: "Why families and coordinators choose Gentle Care",
  items: [
    "Personalised care based on each client's needs",
    "Hands-on care coordination and regular communication",
    "Reliable support workers and nursing staff",
    "Support for NDIS, DVA, aged care, and private clients",
    "A warm and respectful approach to care",
    "Clear communication with families and representatives",
  ] as const,
} as const;
