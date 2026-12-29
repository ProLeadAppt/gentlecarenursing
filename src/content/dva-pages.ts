/**
 * Final DVA page copy for 29 December 2026.
 * Keep this file aligned with the approved DVA pages spec.
 */

export const DVA_UPDATED = "2026-12-29";

export function formatAustralianDate(isoDate: string): string {
  const [year, month, day] = isoDate.split("-").map(Number);
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  return `${day} ${months[month - 1]} ${year}`;
}

export const DVA_UPDATED_LABEL = formatAustralianDate(DVA_UPDATED);

export const DVA_ELIGIBILITY_ROWS = [
  {
    card: "Gold Card",
    dvaName: "Veteran Card, All Conditions",
    whatDvaSays:
      "You may be able to get Community Nursing if you have an assessed clinical need for nursing or personal care at home.",
  },
  {
    card: "White Card",
    dvaName: "Veteran Card, Specific Conditions",
    whatDvaSays:
      "You may be able to get it if the care is clinically necessary for an accepted service-related condition, a DVA-accepted mental health condition, or treatment under Non-Liability Health Care or Provisional Access to Medical Treatment.",
  },
] as const;

export const DVA_PANEL_URL =
  "https://www.dva.gov.au/providers/community-nursing-services-and-providers/panel-of-community-nursing-providers";
export const DVA_COMMUNITY_NURSING_URL =
  "https://www.dva.gov.au/what-we-help-with/care-at-home-and-aged-care-services/living-independently/dva-in-home-programs/community-nursing";
export const DVA_GOLD_CARD_URL =
  "https://www.dva.gov.au/access-benefits/veteran-card/veteran-card-all-conditions";
export const DVA_WHITE_CARD_URL =
  "https://www.dva.gov.au/access-benefits/veteran-card/veteran-card-specific-conditions";
export const DVA_VHC_URL =
  "https://www.dva.gov.au/what-we-help-with/care-at-home-and-aged-care-services/living-independently/dva-in-home-programs/veterans-home-care-vhc";

export const DVA_CLAIM = "DVA Contracted Community Nursing Provider";
export const DVA_PANEL_SOURCE =
  "Gentle Care Nursing Services is listed on the DVA Panel of Community Nursing providers for ACT and NSW (list updated November 2026).";

export const DVA_HUB_TITLE = "DVA Community Nursing Sydney";
export const DVA_HUB_DESCRIPTION =
  "Home nursing and personal care for eligible DVA Veteran Card holders. See who may be eligible and how to get a referral. Call 1300 004 267.";
export const DVA_HUB_H1 = "DVA Community Nursing at Home in Sydney";
export const DVA_HUB_ANSWER =
  "DVA Community Nursing is a program that pays for nursing and personal care at home for eligible Veteran Card holders who need that care. You need a written referral from your GP, a treating doctor in hospital, a hospital discharge planner or a nurse practitioner. Gentle Care Nursing Services offers home nursing and personal care to eligible veterans in the Lower North Shore, Hunters Hill and surrounding areas, the Inner West and the Eastern Suburbs. To ask about care, call 1300 004 267.";

export const DVA_HUB_FAQS = [
  {
    id: "dva-eligible",
    question: "Who is eligible for DVA Community Nursing?",
    answer:
      "Gold Card holders may be eligible if they need nursing or personal care at home. White Card holders may be eligible if the care is for a condition or treatment DVA covers. DVA decides eligibility.",
  },
  {
    id: "dva-white-card",
    question: "Can I get DVA Community Nursing with a White Card?",
    answer:
      "You may be able to, if the care relates to a condition or treatment DVA covers on your card. DVA says the provider must check this with DVA before services start.",
  },
  {
    id: "dva-who-referral",
    question: "Who can write the referral?",
    answer:
      "Your GP, a treating doctor in hospital, a hospital discharge planner or a nurse practitioner.",
  },
  {
    id: "dva-enquiry-referral",
    question: "Does a website enquiry count as a referral?",
    answer:
      "No. It tells us you would like to talk about care. A written referral is still needed for DVA Community Nursing.",
  },
  {
    id: "dva-family",
    question: "Can a family member ask about care?",
    answer:
      "Yes. You can call 1300 004 267 or use our referral page. A written referral is still needed.",
  },
  {
    id: "dva-cost",
    question: "Is there a cost for eligible veterans?",
    answer:
      "DVA says eligible people pay nothing for Community Nursing services funded through this program.",
  },
  {
    id: "dva-vhc",
    question: "Is Veterans' Home Care the same as Community Nursing?",
    answer:
      "No. Veterans' Home Care is a separate DVA program. It can include help such as cleaning and gardening.",
  },
  {
    id: "dva-areas",
    question: "Where does Gentle Care Nursing Services go?",
    answer:
      "The Lower North Shore, Hunters Hill and surrounding areas, the Inner West and the Eastern Suburbs.",
  },
] as const;

export const DVA_AREA_LINKS = [
  {
    href: "/services/dva-community-nursing/north-shore",
    label: "DVA community nursing in the Lower North Shore",
  },
  {
    href: "/services/dva-community-nursing/hunters-hill-and-surrounds",
    label: "DVA community nursing in Hunters Hill and surrounding areas",
  },
  {
    href: "/services/dva-community-nursing/inner-west",
    label: "DVA community nursing in the Inner West",
  },
  {
    href: "/services/dva-community-nursing/sydney-cbd-east",
    label: "DVA community nursing in the Eastern Suburbs",
  },
] as const;

export const AREA_DVA_ANCHORS: Record<string, string> = {
  "north-shore": "DVA community nursing in the Lower North Shore",
  "hunters-hill-and-surrounds": "DVA community nursing in Hunters Hill and surrounding areas",
  "inner-west": "DVA community nursing in the Inner West",
  "sydney-cbd-east": "DVA community nursing in the Eastern Suburbs",
};

export const AREA_DVA_HUB_ANCHOR = "Who may be eligible and how to get a DVA referral";

export const LOWER_NORTH_SHORE_SUBURBS = [
  "North Sydney",
  "St Leonards",
  "Neutral Bay",
  "Mosman",
  "Cremorne",
  "Crows Nest",
  "Cammeray",
  "Kirribilli",
  "Northbridge",
  "Wollstonecraft",
  "Waverton",
  "Naremburn",
  "Artarmon",
  "Willoughby",
  "Chatswood",
  "Lane Cove",
  "Greenwich",
] as const;

export const HUNTERS_HILL_SUBURBS = [
  "Hunters Hill",
  "Woolwich",
  "Gladesville",
  "Ryde",
  "North Ryde",
  "Putney",
] as const;

export const INNER_WEST_SUBURBS = [
  "North Strathfield",
  "Strathfield",
  "Concord",
  "Burwood",
  "Rhodes",
  "Five Dock",
  "Drummoyne",
  "Abbotsford",
  "Balmain",
  "Ashfield",
  "Homebush",
  "Croydon",
] as const;

export const EASTERN_ELIGIBILITY_SNIPPET =
  "Who may be eligible, and how to get a referral: Gold Card holders may be eligible if they need nursing or personal care at home. White Card holders may be eligible if the care is for a condition or treatment DVA covers. DVA decides eligibility. A written referral can come from a GP, a treating doctor in hospital, a hospital discharge planner or a nurse practitioner. For more detail, see who may be eligible and how to get a DVA referral.";

export const EASTERN_EXTRA_FAQS = [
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

export const REWRITTEN_DVA_AREA_SLUGS = [
  "north-shore",
  "hunters-hill-and-surrounds",
  "inner-west",
] as const;

export type RewrittenDvaAreaSlug = (typeof REWRITTEN_DVA_AREA_SLUGS)[number];

export function isRewrittenDvaArea(slug: string): slug is RewrittenDvaAreaSlug {
  return (REWRITTEN_DVA_AREA_SLUGS as readonly string[]).includes(slug);
}

export const DVA_AREA_PAGES = {
  "north-shore": {
    metaDescription:
      "DVA Community Nursing in the Lower North Shore for eligible Veteran Card holders. See how referrals work. Call 1300 004 267.",
    h1: "DVA Community Nursing Across Lower North Shore Sydney",
    intro: [
      "Gentle Care Nursing Services offers DVA Community Nursing in the Lower North Shore. This is home nursing and personal care for eligible Veteran Card holders.",
      "Gentle Care Nursing Services is a DVA Contracted Community Nursing Provider. We are listed on the DVA Panel of Community Nursing providers for ACT and NSW (list updated November 2026).",
    ],
    suburbsHeading: "Suburbs we serve in the Lower North Shore",
    suburbs: LOWER_NORTH_SHORE_SUBURBS,
    suburbsNote: "Chatswood and Mosman also have their own suburb pages on this site.",
    eligibility:
      "Gold Card holders may be eligible if they need nursing or personal care at home. White Card holders may be eligible if the care is for a condition or treatment DVA covers. DVA decides eligibility. For a White Card, DVA says the provider must check eligibility with DVA before services start.",
    eligibilityLinks: true,
    referralHeading: "How to get a referral in the Lower North Shore",
    referral:
      "Ask your GP for a written referral. If you are in hospital, a treating doctor, a hospital discharge planner or a nurse practitioner can write one. Send the written referral to us through our referral page, or call 1300 004 267.",
    referralSteps: null,
    care:
      "Nursing at home, including help with medicines and wound care. Personal care, including help with showering, washing and dressing. The care depends on your referral and care plan.",
    careLinks: false,
    faqHeading: "Common questions about DVA Community Nursing in the Lower North Shore",
    faqs: [
      {
        id: "dva-lns-suburbs",
        question: "Which Lower North Shore suburbs do you visit?",
        answer:
          "North Sydney, St Leonards, Neutral Bay, Mosman, Cremorne, Crows Nest, Cammeray, Kirribilli, Northbridge, Wollstonecraft, Waverton, Naremburn, Artarmon, Willoughby, Chatswood, Lane Cove and Greenwich.",
      },
      {
        id: "dva-lns-referral",
        question: "Do I need a referral?",
        answer:
          "Yes. DVA Community Nursing needs a written referral from your GP, a treating doctor in hospital, a hospital discharge planner or a nurse practitioner.",
      },
      {
        id: "dva-lns-family",
        question: "Can my family call for me?",
        answer:
          "Yes. A family member can call 1300 004 267 or use the referral page. A written referral is still needed.",
      },
      {
        id: "dva-lns-eligibility",
        question: "Where can I read about eligibility?",
        answer: "See who may be eligible and how to get a DVA referral.",
      },
    ],
    related: [
      { href: "/dva", label: "DVA community nursing" },
      { href: "/areas/north-shore", label: "In-home nursing in the Lower North Shore" },
      { href: "/services/personal-care", label: "Personal care at home" },
    ],
  },
  "hunters-hill-and-surrounds": {
    metaDescription:
      "DVA Community Nursing in Hunters Hill, Gladesville, Ryde and Putney for eligible Veteran Card holders. Call 1300 004 267.",
    h1: "DVA Community Nursing in Hunters Hill and Surrounding Areas",
    intro: [
      "This page is for veterans and families in Hunters Hill and the nearby suburbs of Woolwich, Gladesville, Ryde, North Ryde and Putney.",
      "Gentle Care Nursing Services offers DVA Community Nursing here. This is home nursing and personal care for eligible Veteran Card holders.",
      "Gentle Care Nursing Services is a DVA Contracted Community Nursing Provider. We are listed on the DVA Panel of Community Nursing providers for ACT and NSW (list updated November 2026).",
    ],
    suburbsHeading: "Suburbs in Hunters Hill and surrounding areas",
    suburbs: HUNTERS_HILL_SUBURBS,
    suburbsNote: "When you contact us, please name the suburb where care is needed.",
    eligibility:
      "Gold Card holders may be eligible if they need nursing or personal care at home. White Card holders may be eligible if the care is for a condition or treatment DVA covers. DVA decides eligibility. For a White Card, DVA says the provider must check eligibility with DVA before services start.",
    eligibilityLinks: false,
    referralHeading: "How to get a referral in Hunters Hill and surrounding areas",
    referral: null,
    referralSteps: [
      "Ask your GP for a written referral. A GP referral lasts 12 months.",
      "If the person is in hospital, a treating doctor, a hospital discharge planner or a nurse practitioner can write the referral. These referrals last 6 weeks.",
      "Send the written referral through our referral page, or call 1300 004 267. Please include the suburb.",
    ],
    care:
      "Nursing at home, including help with medicines and wound care. Personal care, including help with showering, washing and dressing. The care depends on the referral and care plan.",
    careLinks: true,
    faqHeading: "Common questions about DVA Community Nursing in Hunters Hill and surrounding areas",
    faqs: [
      {
        id: "dva-hh-suburbs",
        question: "Do you visit Woolwich, Gladesville, Ryde, North Ryde and Putney?",
        answer:
          "Yes. These suburbs are part of Hunters Hill and surrounding areas, with Hunters Hill.",
      },
      {
        id: "dva-hh-call",
        question: "What should I tell you when I call?",
        answer:
          "The suburb where care is needed, and whether there is a written referral. You do not need to send extra health details unless the referral form asks for them.",
      },
      {
        id: "dva-hh-white",
        question: "Can a White Card holder get this care?",
        answer:
          "They may be able to, if the care is for a condition or treatment DVA covers. DVA says this is checked before services start.",
      },
      {
        id: "dva-hh-guide",
        question: "Where is the full guide to eligibility and referrals?",
        answer: "On our DVA community nursing page.",
      },
    ],
    related: [
      { href: "/dva", label: "DVA community nursing" },
      { href: "/areas/hunters-hill-and-surrounds", label: "In-home nursing in Hunters Hill and surrounding areas" },
      { href: "/referral", label: "Referral page" },
    ],
  },
  "inner-west": {
    metaDescription:
      "DVA Community Nursing in the Inner West, including Strathfield, Concord and Burwood, for eligible Veteran Card holders. Call 1300 004 267.",
    h1: "DVA Community Nursing Across Inner West Sydney",
    intro: [
      "This page is for veterans and families in the Inner West. Our office is in North Strathfield.",
      "Gentle Care Nursing Services offers DVA Community Nursing in the Inner West. This is home nursing and personal care for eligible Veteran Card holders.",
      "Gentle Care Nursing Services is a DVA Contracted Community Nursing Provider. We are listed on the DVA Panel of Community Nursing providers for ACT and NSW (list updated November 2026).",
    ],
    suburbsHeading: "Inner West suburbs we serve",
    suburbs: INNER_WEST_SUBURBS,
    suburbsNote: "North Strathfield, Strathfield, Concord and Burwood also have suburb pages on this site.",
    eligibility:
      "Gold Card holders may be eligible if they need nursing or personal care at home. White Card holders may be eligible if the care is for a condition or treatment DVA covers. DVA decides eligibility. For a White Card, DVA says the provider must check eligibility with DVA before services start.",
    eligibilityLinks: false,
    referralHeading: "How to get a referral in the Inner West",
    referral:
      "Your GP can write a referral. A treating doctor in hospital, a hospital discharge planner or a nurse practitioner can also write one. The referral must be in writing.",
    referralFollow:
      "You can send it through our referral page or call 1300 004 267. Please name the suburb where care is needed.",
    referralSteps: null,
    care:
      "Nursing at home, including help with medicines and wound care. Personal care, including help with showering, washing and dressing. The care depends on the referral and care plan.",
    careLinks: false,
    faqHeading: "Common questions about DVA Community Nursing in the Inner West",
    faqs: [
      {
        id: "dva-iw-suburbs",
        question: "Which Inner West suburbs do you visit?",
        answer:
          "North Strathfield, Strathfield, Concord, Burwood, Rhodes, Five Dock, Drummoyne, Abbotsford, Balmain, Ashfield, Homebush and Croydon.",
      },
      {
        id: "dva-iw-office",
        question: "Is the office in the Inner West?",
        answer: "Yes. The office is in North Strathfield.",
      },
      {
        id: "dva-iw-referral",
        question: "Who can write a DVA Community Nursing referral?",
        answer:
          "A GP, a treating doctor in hospital, a hospital discharge planner or a nurse practitioner.",
      },
      {
        id: "dva-iw-cards",
        question: "Where can I read about Gold Cards and White Cards?",
        answer: "On our DVA community nursing page.",
      },
    ],
    related: [
      { href: "/dva", label: "DVA community nursing" },
      { href: "/areas/inner-west", label: "In-home nursing in the Inner West" },
      { href: "/referral", label: "Referral page" },
    ],
  },
} as const;
