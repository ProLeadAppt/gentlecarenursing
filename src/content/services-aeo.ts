/**
 * Wave 3 answer-first FAQs and overview tables for /services pages.
 * Copy stays factual, AHPRA-safe, and free of prices, outcome claims and dashes.
 */

export interface ServiceFaq {
  id: string;
  question: string;
  answer: string;
}

export interface ServiceOverviewTableData {
  heading: string;
  intro: string;
  caption: string;
  columns: readonly [string, string, string];
  rows: readonly (readonly [string, string, string])[];
}

export const SERVICES_HUB_LEAD =
  "Clinical nursing services are nursing tasks a nurse does in your home. Gentle Care Nursing Services provides these services across Sydney. They can include wound care, medication support and health monitoring.";

export const SERVICES_HUB_FAQS: readonly ServiceFaq[] = [
  {
    id: "hub-what-clinical-nursing",
    question: "What are clinical nursing services?",
    answer:
      "Clinical nursing services are nursing tasks a nurse does in your home. They can include wound care, medication support and health monitoring. Gentle Care Nursing Services provides these services across Sydney.",
  },
  {
    id: "hub-what-services",
    question: "What in-home services can I ask about?",
    answer:
      "You can ask about clinical nursing, personal care, complex care, overnight support, post-hospital support and community participation. Daily living, hospital-at-home and palliative support also have their own pages. Suitability and availability are confirmed before care is arranged.",
  },
  {
    id: "hub-funding",
    question: "Which funding pathways can be discussed?",
    answer:
      "Enquiries can cover NDIS, DVA Community Nursing, aged care and private fee-for-service care. Eligibility is decided by the relevant program. The team can talk through the pathway that matches the referral.",
  },
  {
    id: "hub-how-start",
    question: "How do I request care or make a referral?",
    answer:
      "Submit a Request Care enquiry, or call 1300 004 267. The office is at Level 1/5 George St, North Strathfield NSW 2137, and is open Mon to Fri 8am to 5pm. The team will review the request and discuss next steps.",
  },
];

export const SERVICES_HUB_OVERVIEW: ServiceOverviewTableData = {
  heading: "How the core services compare",
  intro: "Use this overview to see what each core service is for, and which page has the full detail.",
  caption: "Overview of core in-home services from Gentle Care Nursing Services",
  columns: ["Service", "What it is", "Typical support"],
  rows: [
    ["Clinical nursing", "Nursing tasks delivered in the home by an experienced nurse.", "Wound care, medication support and health monitoring."],
    ["Personal care", "Help with private daily routines, with dignity and choice.", "Bathing, dressing, grooming and mobility support."],
    ["Complex care", "Specialised nursing for higher health needs in the home.", "Tracheostomy care, PEG feeding, catheter care and complex wounds, in line with treating-team plans."],
    ["Overnight support", "Night-time support planned around safety and household routines.", "Active overnight care or sleepover support, depending on assessed need."],
    ["Post-hospital support", "Nursing and care at home after a hospital stay.", "Wound care, medication support, observations, personal care and mobility help."],
    ["Community participation", "Support to take part in community activities and appointments.", "Social outings, appointment attendance and local community access."],
  ],
};

export const SERVICE_ANSWER_FAQS: Record<string, readonly ServiceFaq[]> = {
  "nursing-care": [
    {
      id: "nursing-what-is",
      question: "What is clinical nursing care at home?",
      answer:
        "Clinical nursing care is support in your home from an experienced nurse. It can include wound care, medication support and health monitoring. Gentle Care Nursing Services provides this care across Sydney.",
    },
    {
      id: "nursing-how-contact",
      question: "How do I ask about nursing care in Sydney?",
      answer:
        "Call 1300 004 267 or send a Request Care enquiry. The team will discuss clinical needs, funding pathway, suburb and availability before care is arranged.",
    },
  ],
  "personal-care": [
    {
      id: "personal-what-is",
      question: "What is personal care at home?",
      answer:
        "Personal care is help with private daily tasks such as bathing, dressing and grooming, delivered with respect for dignity and choice.",
    },
    {
      id: "personal-how-contact",
      question: "How do I arrange personal care?",
      answer:
        "Call 1300 004 267 or send a Request Care enquiry. Visit length and timing are confirmed after the team reviews the request.",
    },
  ],
  "complex-care": [
    {
      id: "complex-what-is",
      question: "What is complex care at home?",
      answer:
        "Complex care at home is specialised nursing for higher health needs, such as tracheostomy care, PEG feeding, catheter management and complex wound care, delivered in line with the treating team's plan.",
    },
    {
      id: "complex-how-contact",
      question: "How do I ask whether complex care can be provided at home?",
      answer:
        "Call 1300 004 267 or send a referral. Suitability depends on the clinical plan, home setting and confirmed availability.",
    },
  ],
  "overnight-support": [
    {
      id: "overnight-what-is",
      question: "What is overnight support at home?",
      answer:
        "Overnight support is night-time care at home. Active overnight means the staff member is awake and working. Sleepover means they have a bed and can be woken for limited assistance.",
    },
    {
      id: "overnight-how-contact",
      question: "How do I ask about overnight support?",
      answer:
        "Call 1300 004 267 or send a Request Care enquiry. The team will discuss which overnight model matches the assessed need and current availability.",
    },
  ],
  "post-hospital-care": [
    {
      id: "post-hospital-what-is",
      question: "What is post-hospital care at home?",
      answer:
        "Post-hospital care is nursing and personal support at home after discharge, so recovery can continue in a familiar setting. Confirm suitable support and availability before discharge.",
    },
    {
      id: "post-hospital-how-contact",
      question: "How do I arrange post-hospital support?",
      answer:
        "Call 1300 004 267 or send the discharge details through Request Care. Suitability, visit frequency and a start date need to be confirmed with the team before care is arranged.",
    },
  ],
  "community-participation": [
    {
      id: "community-what-is",
      question: "What is community participation support?",
      answer:
        "Community participation support helps a person attend appointments, social activities and local outings, with a support worker alongside them.",
    },
    {
      id: "community-how-contact",
      question: "How do I ask about community participation?",
      answer:
        "Call 1300 004 267 or send a Request Care enquiry. Goals, transport arrangements and availability are confirmed before support starts.",
    },
  ],
  "assistance-with-daily-living": [
    {
      id: "daily-what-is",
      question: "What is assistance with daily living?",
      answer:
        "Assistance with daily living is practical help with household tasks, meals and routines, so a person can keep managing day-to-day life at home.",
    },
    {
      id: "daily-how-contact",
      question: "How do I arrange daily living support?",
      answer:
        "Call 1300 004 267 or send a Request Care enquiry. The team will discuss the tasks needed, funding pathway and availability.",
    },
  ],
  "hospital-at-home": [
    {
      id: "hah-what-is",
      question: "What is hospital-at-home and step-down care?",
      answer:
        "Hospital-at-home and step-down care is nursing and personal support at home after an admission, for people who are clinically suitable to recover at home. It complements hospital-led pathways and is not a replacement for hospital-led HITH services.",
    },
    {
      id: "hah-how-contact",
      question: "How do I ask about hospital-at-home support?",
      answer:
        "Ask the hospital team or discharge planner to contact Gentle Care Nursing Services, or call 1300 004 267. Suitability and a visit schedule need to be confirmed before discharge wherever possible.",
    },
  ],
  "palliative-care": [
    {
      id: "palliative-what-is",
      question: "What is palliative care at home?",
      answer:
        "Palliative care at home is in-home nursing focused on comfort, symptom support and family support, delivered in coordination with specialist palliative care teams.",
    },
    {
      id: "palliative-how-contact",
      question: "How do I ask about palliative support at home?",
      answer:
        "Call 1300 004 267 or send a referral. The team will discuss goals of care, coordination with the treating team and current availability.",
    },
  ],
};

export const SERVICE_OVERVIEWS: Record<string, ServiceOverviewTableData> = {
  "nursing-care": {
    heading: "Clinical nursing overview",
    intro: "This table summarises the nursing tasks described on this page. Clinical suitability is confirmed before care is arranged.",
    caption: "Overview of clinical nursing support at home",
    columns: ["Support", "What it can include", "Notes"],
    rows: [
      ["Wound care", "Assessment and dressing of acute, chronic or surgical wounds.", "Follows the treating plan and is delivered by nursing staff."],
      ["Medication support", "Help with medicines, including injections where ordered.", "Given in line with the doctor's orders."],
      ["Health monitoring", "Checks such as blood pressure, blood sugar and oxygen levels.", "Changes can be reported to the person's GP or treating team."],
      ["Catheter and continence care", "Catheter support and continence management.", "Delivered with privacy and dignity."],
    ],
  },
  "personal-care": {
    heading: "Personal care overview",
    intro: "This table summarises personal care tasks described on this page. Support is planned around the person's routine and preferences.",
    caption: "Overview of personal care at home",
    columns: ["Support", "What it can include", "Notes"],
    rows: [
      ["Bathing and showering", "Help with showering, sponge baths or hair washing.", "Privacy and safety come first."],
      ["Dressing and grooming", "Help with clothing, shaving and skin care.", "The person keeps choice over their routine."],
      ["Mobility support", "Help moving safely around the home during personal care.", "The visit is planned around the home layout."],
      ["Related daily help", "Meal assistance and gentle skin checks where needed.", "Household tasks may sit with daily living support."],
    ],
  },
  "complex-care": {
    heading: "Complex care at home in Sydney overview",
    intro: "This table summarises complex care at home in Sydney. Care is provided only when it is appropriate for the home setting.",
    caption: "Overview of complex care at home in Sydney",
    columns: ["Support", "What it can include", "Notes"],
    rows: [
      ["Tracheostomy care", "Airway care, monitoring and suctioning support as directed.", "Follows the treating team's instructions."],
      ["PEG feeding", "PEG site care, feeding regimes and tolerance monitoring.", "Follows dietitian and medical instructions."],
      ["Catheter management", "Catheter care in the home.", "Clinical suitability is confirmed first."],
      ["Complex wound care", "Dressings for complex or chronic wounds.", "Reporting goes back to the treating team."],
    ],
  },
  "overnight-support": {
    heading: "Overnight support overview",
    intro: "This table compares the overnight models described on this page. The model is chosen after the overnight need is discussed.",
    caption: "Overview of overnight support at home",
    columns: ["Model or task", "What it can include", "Notes"],
    rows: [
      ["Active overnight", "A staff member stays awake to monitor and assist.", "Used when overnight supervision needs to stay active."],
      ["Sleepover", "A staff member sleeps in the home and can be woken for limited assistance.", "Assistance is limited, as described on this page."],
      ["Medication and hydration", "Overnight medicines and drinks as planned.", "Timing follows the care plan."],
      ["Toileting and checks", "Bathroom help and comfort checks.", "Checks stay discreet and planned."],
    ],
  },
  "post-hospital-care": {
    heading: "Post-hospital support overview",
    intro: "This table summarises recovery support described on this page. Confirm suitable support and availability before discharge.",
    caption: "Overview of post-hospital nursing and care at home",
    columns: ["Support", "What it can include", "Notes"],
    rows: [
      ["Clinical nursing", "Wound care, medication support and observations.", "Visit frequency is agreed after assessment."],
      ["Personal care", "Help with daily routines while strength returns.", "Planned around the discharge advice."],
      ["Mobility support", "Help with transfers and moving safely at home.", "The home setup is discussed before start."],
      ["Family communication", "Updates and questions during the early recovery period.", "The treating team remains the clinical lead."],
    ],
  },
  "community-participation": {
    heading: "Community participation overview",
    intro: "This table summarises community support described on this page. Activities are planned around the person's goals.",
    caption: "Overview of community participation support",
    columns: ["Support", "What it can include", "Notes"],
    rows: [
      ["Appointments", "Support to attend health or community appointments.", "Transport arrangements are confirmed in advance."],
      ["Social activities", "Support to join social outings.", "The person chooses the activity where possible."],
      ["Local access", "Help getting to shops, groups or community places.", "Support stays within the agreed plan."],
      ["Goal work", "Visits aligned with documented social goals.", "Coordinators can share the relevant plan details."],
    ],
  },
  "assistance-with-daily-living": {
    heading: "Daily living support overview",
    intro: "This table summarises practical household support described on this page. Tasks are agreed with the person and their plan.",
    caption: "Overview of assistance with daily living",
    columns: ["Support", "What it can include", "Notes"],
    rows: [
      ["Meals", "Meal preparation support.", "Dietary needs are discussed first."],
      ["Household tasks", "Light housekeeping, laundry and grocery support.", "The person keeps choice over how tasks are done."],
      ["Routines", "Help keeping a weekly household routine.", "Visit frequency is agreed in the plan."],
      ["Independence", "Support delivered with the person, not only for them.", "The aim is to keep skills in daily use."],
    ],
  },
  "hospital-at-home": {
    heading: "Hospital-at-home overview",
    intro: "This table summarises step-down support described on this page. The person needs to be clinically suitable to be at home.",
    caption: "Overview of hospital-at-home and step-down care",
    columns: ["Support", "What it can include", "Notes"],
    rows: [
      ["Observations", "Clinical checks during recovery at home.", "Escalation follows the agreed plan."],
      ["Medication and wounds", "Medication support and wound care.", "Delivered in coordination with the discharge team."],
      ["Personal care and mobility", "Daily care and transfer support.", "The home setting is checked for suitability."],
      ["Care model", "Step-down support after hospital.", "This is not a replacement for hospital-led HITH services."],
    ],
  },
  "palliative-care": {
    heading: "Palliative care overview",
    intro: "This table summarises comfort-focused support described on this page. Care is coordinated with specialist palliative teams.",
    caption: "Overview of palliative and end-of-life support at home",
    columns: ["Support", "What it can include", "Notes"],
    rows: [
      ["Comfort care", "Nursing focused on comfort and symptom support.", "Goals of care stay with the person and treating team."],
      ["Personal care", "Help with daily routines as needs change.", "Visits stay calm and respectful."],
      ["Family support", "Practical support and clear communication for family.", "Questions can be taken back to the specialist team."],
      ["Coordination", "Liaison with GPs and palliative services.", "Specialist palliative teams remain involved."],
    ],
  },
};

export function mergeServiceFaqs(slug: string, existing: readonly ServiceFaq[]): ServiceFaq[] {
  return [...(SERVICE_ANSWER_FAQS[slug] ?? []), ...existing];
}
