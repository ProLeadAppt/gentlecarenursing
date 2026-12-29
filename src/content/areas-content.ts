/**
 * Content for area/region landing pages (Local SEO: neighbourhood-style).
 * One entry per region; used by /areas and /areas/[region].
 */

import { AREAS_SERVED } from "./areas-served";

export interface AreaContent {
  region: string;
  slug: string;
  headline: string;
  description: string;
  body: string;
  examples?: string[];
  suburbs: readonly string[];
}

export function slugifyRegion(region: string): string {
  const match = AREAS_SERVED.find((area) => area.region === region);
  if (match) return match.slug;
  return region
    .toLowerCase()
    .replace(/\s*&\s*/g, " ")
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "");
}

function areaDescription(region: string): string {
  const sydneySuffix = /sydney/i.test(region) ? "" : ", Sydney";
  return `In-home nursing and personal care in ${region}${sydneySuffix}. Registered NDIS provider and DVA Contracted Community Nursing Provider. Contact us to discuss your care needs.`;
}

const LOCAL_COPY: Record<string, Pick<AreaContent, "headline" | "body" | "examples">> = {
  "Lower North Shore": {
    headline:
      "Gentle Care Nursing Services provides in-home nursing and personal care on the Lower North Shore, including North Sydney, Mosman and Chatswood. Call 1300 004 267 to enquire.",
    body:
      "This Lower North Shore region covers North Sydney, St Leonards, Neutral Bay, Mosman, Cremorne, Crows Nest, Cammeray, Kirribilli, Northbridge, Wollstonecraft, Waverton, Naremburn, Artarmon, Willoughby, Chatswood, Lane Cove and Greenwich. Chatswood is in Willoughby City Council. The Chatswood page names Royal North Shore Hospital (RNSH), Macquarie University Hospital and North Shore Private Hospital. Mosman is its own council. The Mosman page names Mater Hospital, North Shore Private and RNSH. Only Chatswood and Mosman have suburb pages so far. Those hospital names are for finding the area. They do not mean a referral deal.",
    examples: [
      "An older person in Mosman who wants to stay in a long-held home. The hospitals named on that page are RNSH, North Shore Private and Mater Hospital.",
      "A family in Chatswood asking about NDIS nursing in a busy Lower North Shore centre.",
      "A veteran in Lane Cove or Neutral Bay asking about DVA Community Nursing at home. DVA decides eligibility.",
    ],
  },
  "Hunters Hill and surrounding areas": {
    headline:
      "In-home nursing for Hunters Hill and surrounding areas, including Ryde, Putney, Gladesville and Hunters Hill. Call 1300 004 267 to enquire.",
    body:
      "Hunters Hill and surrounding areas covers Hunters Hill, Woolwich, Gladesville, Ryde, North Ryde and Putney. These suburbs sit between the Inner West and the Lower North Shore. Dedicated suburb pages are not published for this group yet. An enquiry should name the suburb where visits would happen, the care requested and the preferred timing. Coverage is confirmed by the team before care is arranged.",
    examples: [
      "A family in Hunters Hill asking about nursing at home and naming Hunters Hill in the enquiry.",
      "An older resident in Ryde or Putney who wants personal care visits at home.",
      "A person in Gladesville asking whether Gentle Care Nursing Services can discuss care in that suburb.",
    ],
  },
  "Inner West": {
    headline:
      "Gentle Care Nursing Services provides in-home nursing and personal care in the Inner West, including Strathfield, Concord and Burwood. Call 1300 004 267 to enquire.",
    body:
      "This Inner West region covers North Strathfield, Strathfield, Concord, Burwood, Ashfield, Homebush, Croydon, Rhodes, Five Dock, Drummoyne, Abbotsford and Balmain. Ashfield, Homebush and Croydon are served suburbs and do not have separate suburb pages. The office is in North Strathfield, which sits beside Strathfield and is not the same suburb. Concord Hospital is on Hospital Road in Concord. The Strathfield and Concord pages also name Royal Prince Alfred Hospital (RPA). Strathfield Council, the City of Canada Bay and Burwood Council are the councils for the suburbs that have their own pages. A hospital name is local context only. It is not a partnership or a referral arrangement. Pages to open next: North Strathfield, Strathfield, Concord, Concord West and Burwood.",
    examples: [
      "A family in Concord arranging nursing at home after a stay at Concord Hospital, once the treating team has set out the follow-up care.",
      "An NDIS participant in Burwood who needs personal care in a unit. Stairs or lift access can be included in the enquiry so the team can plan the conversation.",
      "Care needed in Strathfield itself. The office address is in North Strathfield, so the enquiry should name the suburb where the visits would happen.",
    ],
  },
  "Eastern Suburbs": {
    headline:
      "In-home nursing for the Eastern Suburbs, including Double Bay, Rose Bay, Woollahra, Paddington and Bondi Junction.",
    body:
      "The Eastern Suburbs group covers Double Bay, Edgecliff, Rose Bay, Vaucluse, Bellevue Hill, Woollahra, Paddington, Bondi Junction, Randwick, Bondi, Sydney CBD and Surry Hills. Randwick, Bondi and Sydney CBD have suburb pages. Surry Hills is a served suburb and does not have a separate suburb page. Hospital names on those suburb pages are local context only. They are not a claim of a partnership with Gentle Care Nursing Services.",
    examples: [
      "A family in Woollahra or Paddington asking about nursing visits at home.",
      "A person in Double Bay or Rose Bay who wants personal care while remaining in their own home.",
      "An enquiry for Bondi Junction that names the suburb, the care requested and the preferred timing.",
    ],
  },
};

export const AREAS_CONTENT: AreaContent[] = AREAS_SERVED.map((area) => {
  const local = LOCAL_COPY[area.region];
  if (!local) {
    throw new Error(`Missing local copy for ${area.region}`);
  }
  return {
    region: area.region,
    slug: area.slug,
    headline: local.headline,
    description: areaDescription(area.region),
    body: local.body,
    examples: local.examples,
    suburbs: area.suburbs,
  };
});

export function getAreaContentBySlug(slug: string): AreaContent | undefined {
  return AREAS_CONTENT.find((a) => a.slug === slug);
}

export function getAllAreaSlugs(): string[] {
  return AREAS_CONTENT.map((a) => a.slug);
}
