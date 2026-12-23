/**
 * Content for area/region landing pages (Local SEO: neighbourhood-style).
 * One entry per region; used by /areas and /areas/[region].
 * Answer-first copy for featured snippets and search results.
 *
 * Each region has its own local detail from suburbs already published on
 * this site (councils, hospitals, neighbouring places). Descriptions stay
 * on the existing meta lines so schema text does not shift.
 */

import { AREAS_SERVED } from "./areas-served";

export interface AreaContent {
  /** Region name (matches AREAS_SERVED.region) */
  region: string;
  /** URL slug (e.g. inner-west) */
  slug: string;
  /** Direct answer for "in-home nursing [region]" (one or two sentences) */
  headline: string;
  /** Snippet-style description (meta + above fold) */
  description: string;
  /** Short paragraph: who we serve, how to get care, reassurance */
  body: string;
  /** Optional: short examples of the kinds of clients we support in this region */
  examples?: string[];
  /** Suburbs in this region (from AREAS_SERVED) */
  suburbs: readonly string[];
}

export function slugifyRegion(region: string): string {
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
  "Inner West": {
    headline:
      "Gentle Care Nursing Services provides in-home nursing and personal care in the Inner West, including Strathfield, Concord and Burwood. Call 1300 004 267 to enquire.",
    body:
      "This Inner West region covers Strathfield, Burwood, Ashfield, Concord, Homebush and Croydon. The office is in North Strathfield, which sits beside Strathfield and is not the same suburb. Concord Hospital is on Hospital Road in Concord. The Strathfield and Concord pages also name Royal Prince Alfred Hospital (RPA). Strathfield Council, the City of Canada Bay and Burwood Council are the councils for the suburbs that have their own pages. A hospital name is local context only. It is not a partnership or a referral arrangement. Pages to open next: Strathfield, Concord and Burwood.",
    examples: [
      "A family in Concord arranging nursing at home after a stay at Concord Hospital, once the treating team has set out the follow-up care.",
      "An NDIS participant in Burwood who needs personal care in a unit. Stairs or lift access can be included in the enquiry so the team can plan the conversation.",
      "Care needed in Strathfield itself. The office address is in North Strathfield, so the enquiry should name the suburb where the visits would happen.",
    ],
  },
  "Sydney CBD & East": {
    headline:
      "In-home nursing for the Sydney CBD and the eastern suburbs, including Surry Hills, Bondi, Randwick, Paddington and Woollahra.",
    body:
      "The Sydney CBD page is about apartment living in the City of Sydney. It names St Vincent's Hospital for residents east of Pitt Street, and Royal Prince Alfred Hospital for areas west of Central. Bondi is in Waverley Council. That page also names St Vincent's, plus Prince of Wales Hospital. Randwick is different again: it is the Randwick health precinct, with Prince of Wales Hospital, Sydney Children's Hospital and the Royal Hospital for Women close together. Paddington and Woollahra are in this region and do not have their own suburb pages. Hospital names here are not a claim of a partnership with Gentle Care Nursing Services.",
    examples: [
      "An older resident in Bondi who wants nursing visits while staying in their own home near the beach.",
      "A person in a Sydney CBD apartment whose nearest major hospital, on the CBD page, is St Vincent's Hospital.",
      "A family in Randwick arranging care near the Prince of Wales Hospital precinct.",
    ],
  },
  "North Shore": {
    headline:
      "In-home nursing on the North Shore for Chatswood, North Sydney, Lane Cove, Willoughby, Mosman and Neutral Bay.",
    body:
      "Chatswood is in Willoughby City Council. The Chatswood page describes it as a major North Shore centre with a large Chinese and Korean community, and it names Royal North Shore Hospital (RNSH), Macquarie University Hospital and North Shore Private Hospital. Mosman is its own council. The Mosman page notes a high share of older residents and names Mater Hospital and North Shore Private as well as RNSH. North Sydney, Lane Cove, Willoughby and Neutral Bay are in the same region. Only Chatswood and Mosman have suburb pages so far. Those hospital names are for finding the area. They do not mean a referral deal.",
    examples: [
      "An older person in Mosman who wants to stay in a long-held home. The hospitals named on that page are RNSH, North Shore Private and Mater Hospital.",
      "A family in Chatswood asking about NDIS nursing in a busy North Shore centre.",
      "A veteran in Lane Cove or Neutral Bay asking about DVA Community Nursing at home. DVA decides eligibility.",
    ],
  },
  "Western Sydney": {
    headline:
      "In-home nursing across Western Sydney, from Parramatta and Blacktown to Penrith, Liverpool, Bankstown and Auburn.",
    body:
      "Parramatta is in the City of Parramatta. Westmead Hospital is in Westmead, on Hawkesbury Road. The Parramatta page also names Westmead Private Hospital and Cumberland Hospital. Liverpool is further south-west, in Liverpool City Council, and its page names Liverpool Hospital, Bankstown-Lidcombe Hospital and Fairfield Hospital. Blacktown, Penrith, Bankstown and Auburn are in this same region and do not have their own pages yet. Saying a hospital is nearby does not mean Gentle Care Nursing Services has a partnership or a priority path from that hospital.",
    examples: [
      "Someone leaving Westmead Hospital who is arranging care at home in Parramatta. The Parramatta page says to ask the treating team what follow-up is required.",
      "A family in Liverpool asking about nursing at home, with Liverpool Hospital as the tertiary hospital named on that page.",
      "An NDIS participant in Blacktown, Penrith or Auburn. Those places are covered on this region page, not on a separate suburb page.",
    ],
  },
  "South Sydney": {
    headline:
      "In-home nursing in South Sydney, from Hurstville and Kogarah through the Sutherland Shire to Cronulla.",
    body:
      "Hurstville is in Georges River Council. Its page names St George Hospital in Kogarah as the local public hospital, and Sutherland Hospital in Caringbah as the other hospital people use. Sutherland and Cronulla are both in Sutherland Shire Council. The Cronulla page describes a beach suburb with one of the older populations in southern Sydney, and a short drive to Sutherland Hospital. Kogarah, Rockdale and Mascot are in this region without their own suburb pages. Mascot is closer to the airport and the city. Cronulla is the coastal end of the Shire. That split is why this page is not the same as the Western Sydney page, even though both sit south of the harbour.",
    examples: [
      "A family in Hurstville arranging care, with St George Hospital in Kogarah as the public hospital named on the Hurstville page.",
      "An older resident in Cronulla who wants to stay in the Shire. The Cronulla page points to Sutherland Hospital in Caringbah.",
      "Someone in Sutherland whose local public hospital, on that page, is Sutherland Hospital in Caringbah, with St George Hospital as the other option.",
    ],
  },
  "Northern Beaches": {
    headline:
      "A Northern Beaches nurse can visit at home in Sydney, from Manly and Dee Why through Brookvale, Mona Vale, Narrabeen and Avalon.",
    body:
      "People looking for a Northern Beaches nurse in Sydney usually need in-home nursing, personal care or community nursing in a named suburb. Manly and Dee Why are in Northern Beaches Council, on the peninsula north of the harbour. Both pages name Northern Beaches Hospital at Frenchs Forest as the local public hospital. The Manly page also names Royal North Shore Hospital for care that needs a larger public hospital. The Dee Why page notes a rehabilitation service at Northern Beaches Hospital that people use after a hospital stay. Brookvale, Mona Vale, Narrabeen and Avalon are on this page only. Travel between these suburbs takes longer than a short Inner West trip, so an enquiry should include the suburb and the timing you have in mind.",
    examples: [
      "A Manly resident whose page names Northern Beaches Hospital at Frenchs Forest as the local public hospital, and Royal North Shore Hospital for more complex public care.",
      "A person in Dee Why, in a unit or a family home, using the same Frenchs Forest hospital as the local public hospital.",
      "A family in Mona Vale, Narrabeen or Avalon. These suburbs are part of the Northern Beaches region and do not have separate suburb pages yet.",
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
    slug: slugifyRegion(area.region),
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
