/**
 * Single source of truth for areas served.
 * Used by schema (areaServed), AreasWeServe section, and any area-related copy.
 *
 * Client service areas as of 29 December 2026:
 * Lower North Shore; Hunters Hill and surrounding areas; Inner West; Eastern Suburbs.
 */

export interface AreaGroup {
  readonly region: string;
  readonly slug: string;
  readonly suburbs: readonly string[];
}

export const SERVICE_AREA_LINE =
  "The Lower North Shore, Hunters Hill and surrounding areas, the Inner West, and the Eastern Suburbs.";

export const SERVICE_AREA_FAQ_ANSWER =
  "Gentle Care Nursing Services provides in-home nursing and personal care across the Lower North Shore, Hunters Hill and surrounding areas, the Inner West, and the Eastern Suburbs. Served suburbs include Randwick, Bondi, Sydney CBD and Surry Hills in the Eastern Suburbs, and Ashfield, Homebush and Croydon in the Inner West. If you are not sure whether we cover your suburb, please call 1300 004 267 and our team will confirm.";


/** Area names used in Tessa's 29 December 2026 internal-link anchors. */
export const AREA_LINK_PHRASES: Record<string, string> = {
  "north-shore": "the Lower North Shore",
  "hunters-hill-and-surrounds": "Hunters Hill and surrounding areas",
  "inner-west": "the Inner West",
  "sydney-cbd-east": "the Eastern Suburbs",
};

export const AREAS_SERVED: readonly AreaGroup[] = [
  {
    region: "Lower North Shore",
    slug: "north-shore",
    suburbs: [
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
    ],
  },
  {
    region: "Hunters Hill and surrounding areas",
    slug: "hunters-hill-and-surrounds",
    suburbs: ["Hunters Hill", "Woolwich", "Gladesville", "Ryde", "North Ryde", "Putney"],
  },
  {
    region: "Inner West",
    slug: "inner-west",
    suburbs: [
      "North Strathfield",
      "Strathfield",
      "Concord",
      "Burwood",
      "Ashfield",
      "Homebush",
      "Croydon",
      "Rhodes",
      "Five Dock",
      "Drummoyne",
      "Abbotsford",
      "Balmain",
    ],
  },
  {
    region: "Eastern Suburbs",
    slug: "sydney-cbd-east",
    suburbs: [
      "Double Bay",
      "Edgecliff",
      "Rose Bay",
      "Vaucluse",
      "Bellevue Hill",
      "Woollahra",
      "Paddington",
      "Bondi Junction",
      "Randwick",
      "Bondi",
      "Sydney CBD",
      "Surry Hills",
    ],
  },
] as const;
