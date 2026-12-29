/**
 * Out-of-area URLs that 301 to /areas in one hop.
 * Keep this list aligned with next.config redirects and the sitemap.
 */
export const OUT_OF_AREA_REDIRECTS = [
  "/areas/western-sydney",
  "/areas/south-sydney",
  "/areas/northern-beaches",
  "/suburbs/manly",
  "/suburbs/dee-why",
  "/suburbs/parramatta",
  "/suburbs/liverpool",
  "/suburbs/hurstville",
  "/suburbs/sutherland",
  "/suburbs/cronulla",
  "/services/ndis-services/western-sydney",
  "/services/ndis-services/south-sydney",
  "/services/ndis-services/northern-beaches",
  "/services/dva-community-nursing/western-sydney",
  "/services/dva-community-nursing/south-sydney",
  "/services/dva-community-nursing/northern-beaches",
  "/services/in-home-nursing-care/western-sydney",
  "/services/in-home-nursing-care/south-sydney",
  "/services/in-home-nursing-care/northern-beaches",
  "/services/personal-care-daily-living/western-sydney",
  "/services/personal-care-daily-living/south-sydney",
  "/services/personal-care-daily-living/northern-beaches",
  "/services/complex-care-support/western-sydney",
  "/services/complex-care-support/south-sydney",
  "/services/complex-care-support/northern-beaches",
] as const;

export const OUT_OF_AREA_REDIRECT_TARGET = "/areas";
