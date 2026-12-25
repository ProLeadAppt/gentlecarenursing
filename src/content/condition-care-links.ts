/**
 * Contextual internal links to published condition pages and daily living
 * support. Slugs come from CONDITIONS and the daily living service route.
 */

import { CONDITIONS } from "@/content/conditions";

export interface CareLink {
  href: string;
  title: string;
  description: string;
}

const CONDITION_DESCRIPTIONS: Record<string, string> = {
  "multiple-sclerosis": "In-home nursing and personal care for people living with MS.",
  "motor-neurone-disease": "In-home nursing for people living with MND and their families.",
  "parkinsons-disease": "In-home nursing and personal care for people living with Parkinson's.",
  "spinal-cord-injury": "In-home nursing for people living with spinal cord injury.",
  "acquired-brain-injury": "In-home nursing for people recovering from brain injury.",
  "cerebral-palsy": "In-home nursing and support for NDIS participants with cerebral palsy.",
};

export const CONDITION_CARE_LINKS: readonly CareLink[] = CONDITIONS.map((entry) => ({
  href: `/conditions/${entry.slug}`,
  title: entry.data.title.replace(/^In-Home Nursing & Care for /, "").replace(/ in Sydney$/, ""),
  description: CONDITION_DESCRIPTIONS[entry.slug] ?? entry.data.title,
}));

export const DAILY_LIVING_LINK: CareLink = {
  href: "/services/assistance-with-daily-living",
  title: "Assistance with Daily Living",
  description: "Practical help with meals, household tasks and daily routines at home.",
};

export const CONDITIONS_HUB_LINK: CareLink = {
  href: "/conditions",
  title: "Nursing by condition",
  description: "See the full list of condition-specific in-home nursing pages.",
};
