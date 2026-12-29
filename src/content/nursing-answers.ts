/**
 * Factual answer blocks for clinical nursing services, clinical nursing care,
 * and community nursing care in Sydney. Copy stays AHPRA-safe: published
 * service scope only, with no outcome claims, prices or availability promises.
 */

export interface NursingFactAnswer {
  id: string;
  question: string;
  answer: string;
}

export const NURSING_FACT_ANSWERS: readonly NursingFactAnswer[] = [
  {
    id: "clinical-nursing-services",
    question: "What are clinical nursing services?",
    answer:
      "Clinical nursing services are nursing tasks a nurse does in your home. Gentle Care Nursing Services provides these services across Sydney. They can include wound care, medication support and health monitoring.",
  },
  {
    id: "clinical-nursing-care",
    question: "What is clinical nursing care?",
    answer:
      "Clinical nursing care is support in your home from an experienced nurse. It can include wound care, medication support and health monitoring. Gentle Care Nursing Services provides this care across Sydney.",
  },
  {
    id: "community-nursing-care-sydney",
    question: "What is community nursing care in Sydney?",
    answer:
      "Community nursing care in Sydney is nursing care in a person's home or local community, rather than on a hospital ward. Gentle Care Nursing Services takes enquiries for this care across Sydney. What is arranged depends on needs, funding and current availability.",
  },
];

export const PRIVATE_NURSING_HOME_ANSWER: NursingFactAnswer = {
  id: "private-nursing-at-home",
  question: "What is private nursing at home?",
  answer:
    "Private nursing at home is nursing and personal care in a person's home that they pay for themselves, rather than through NDIS, DVA or aged care funding. Gentle Care Nursing Services provides this care across Sydney. Suitability, availability and costs are confirmed before care is arranged.",
};

export const POST_HOSPITAL_HOME_ANSWER: NursingFactAnswer = {
  id: "post-hospital-nursing-at-home",
  question: "What does post-hospital nursing at home involve?",
  answer:
    "Post-hospital nursing at home is nursing and personal care after a person leaves hospital, so support continues in the home. In Sydney, this can include wound care, medication support, observations and help with daily routines, depending on the discharge plan. Suitability, visit frequency and a start date are confirmed with the team before care is arranged.",
};
