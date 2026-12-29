/**
 * Nearby suburb pages kept live for now, pending client confirmation.
 * These names are not part of the four published service-area groups.
 * Remove this list, the matching suburb pages, and /suburbs links together
 * if the client asks to drop them.
 */
export const NEARBY_SUBURB_PAGES_PENDING_CLIENT = [
  { name: "Randwick", slug: "randwick", hasPage: true },
  { name: "Bondi", slug: "bondi", hasPage: true },
  { name: "Sydney CBD", slug: "sydney-cbd", hasPage: true },
  { name: "Surry Hills", slug: "surry-hills", hasPage: false },
  { name: "Ashfield", slug: "ashfield", hasPage: false },
  { name: "Homebush", slug: "homebush", hasPage: false },
  { name: "Croydon", slug: "croydon", hasPage: false },
] as const;

export const NEARBY_SUBURB_PAGE_SLUGS = NEARBY_SUBURB_PAGES_PENDING_CLIENT
  .filter((item) => item.hasPage)
  .map((item) => item.slug);
