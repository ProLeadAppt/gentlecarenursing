"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, MapPin, Phone, Stethoscope } from "lucide-react";
import { SITE } from "@/lib/constants";

type SupportId =
  | "clinical-nursing"
  | "personal-care"
  | "complex-care"
  | "ndis"
  | "dva"
  | "post-hospital";

type RegionSlug =
  | "inner-west"
  | "sydney-cbd-east"
  | "north-shore"
  | "western-sydney"
  | "south-sydney"
  | "northern-beaches";

interface SupportOption {
  id: SupportId;
  label: string;
  summary: string;
  serviceHref: string;
  serviceLinkLabel: string;
  serviceRegionSlug?: string;
  extraHref?: string;
  extraLabel?: string;
  prepNote: string;
}

interface RegionOption {
  slug: RegionSlug;
  label: string;
  suburbs: string;
}

const SUPPORT_OPTIONS: readonly SupportOption[] = [
  {
    id: "clinical-nursing",
    label: "In-home clinical nursing",
    summary: "Wound care, medication support, catheter care and clinical visits at home.",
    serviceHref: "/services/nursing-care",
    serviceLinkLabel: "Clinical nursing overview",
    serviceRegionSlug: "in-home-nursing-care",
    prepNote: "Have your GP or specialist care plan, current medication list and preferred visit times ready to share.",
  },
  {
    id: "personal-care",
    label: "Personal care and daily living",
    summary: "Help with showering, dressing, mobility, meals and everyday home routines.",
    serviceHref: "/services/personal-care",
    serviceLinkLabel: "Personal care overview",
    serviceRegionSlug: "personal-care-daily-living",
    extraHref: "/services/assistance-with-daily-living",
    extraLabel: "Assistance with daily living",
    prepNote: "Note which parts of the day need support most, such as mornings, evenings or meal times.",
  },
  {
    id: "complex-care",
    label: "Complex care support",
    summary: "Higher-needs clinical care planned with registered nurses and your health team.",
    serviceHref: "/services/complex-care",
    serviceLinkLabel: "Complex care overview",
    serviceRegionSlug: "complex-care-support",
    prepNote: "Keep recent discharge notes, equipment details and specialist contacts handy when you call or enquire.",
  },
  {
    id: "ndis",
    label: "NDIS nursing and support",
    summary: "In-home nursing, daily living and community support for NDIS participants.",
    serviceHref: "/ndis",
    serviceLinkLabel: "NDIS care overview",
    serviceRegionSlug: "ndis-services",
    extraHref: "/services/community-participation",
    extraLabel: "Community participation",
    prepNote: "Have your NDIS plan management type (self, plan or NDIA managed) and support coordinator details ready if you have one.",
  },
  {
    id: "dva",
    label: "DVA community nursing",
    summary: "In-home community nursing for eligible Veteran Card holders with a referral.",
    serviceHref: "/dva",
    serviceLinkLabel: "DVA community nursing overview",
    serviceRegionSlug: "dva-community-nursing",
    prepNote: "Have your DVA Gold or White Card details and GP or hospital referral ready to discuss with our team.",
  },
  {
    id: "post-hospital",
    label: "Post-hospital or aged care",
    summary: "Steady nursing and daily help after a hospital stay or for older family members at home.",
    serviceHref: "/services/post-hospital-care",
    serviceLinkLabel: "Post-hospital care overview",
    extraHref: "/aged-care",
    extraLabel: "Aged care at home",
    prepNote: "Share your expected discharge date, follow-up appointments and any short-term recovery goals.",
  },
] as const;

const REGION_OPTIONS: readonly RegionOption[] = [
  {
    slug: "inner-west",
    label: "Inner West",
    suburbs: "Strathfield, Burwood, Ashfield, Concord, Homebush, Croydon",
  },
  {
    slug: "sydney-cbd-east",
    label: "Sydney CBD & East",
    suburbs: "Sydney CBD, Surry Hills, Bondi, Randwick, Paddington, Woollahra",
  },
  {
    slug: "north-shore",
    label: "North Shore",
    suburbs: "Chatswood, North Sydney, Lane Cove, Willoughby, Mosman, Neutral Bay",
  },
  {
    slug: "western-sydney",
    label: "Western Sydney",
    suburbs: "Parramatta, Blacktown, Penrith, Liverpool, Bankstown, Auburn",
  },
  {
    slug: "south-sydney",
    label: "South Sydney",
    suburbs: "Hurstville, Kogarah, Sutherland, Cronulla, Rockdale, Mascot",
  },
  {
    slug: "northern-beaches",
    label: "Northern Beaches",
    suburbs: "Manly, Dee Why, Brookvale, Mona Vale, Narrabeen, Avalon",
  },
] as const;

export function CareNeedsGuide() {
  const [supportId, setSupportId] = useState<SupportId>("clinical-nursing");
  const [regionSlug, setRegionSlug] = useState<RegionSlug>("inner-west");

  const selectedSupport =
    SUPPORT_OPTIONS.find((item) => item.id === supportId) ?? SUPPORT_OPTIONS[0];
  const selectedRegion =
    REGION_OPTIONS.find((item) => item.slug === regionSlug) ?? REGION_OPTIONS[0];

  const regionalServiceHref = selectedSupport.serviceRegionSlug
    ? `/services/${selectedSupport.serviceRegionSlug}/${selectedRegion.slug}`
    : null;
  const areaHref = `/areas/${selectedRegion.slug}`;

  return (
    <section
      id="care-needs-guide"
      className="premium-section premium-guide-section"
      aria-labelledby="care-needs-guide-title"
    >
      <div className="premium-wrap">
        <div className="premium-guide-layout">
          <div className="premium-guide-intro">
            <p className="premium-eyebrow">Care-Needs Guide</p>
            <h2 id="care-needs-guide-title">Find the right page for your care</h2>
            <p className="premium-intro">
              Choose the type of support you are looking for and your Sydney region. We will point you straight to the matching service and local area pages, plus what helps to have ready when we talk.
            </p>
          </div>

          <div className="premium-guide-panel">
            <fieldset className="premium-guide-group">
              <legend className="premium-guide-legend">
                <Stethoscope aria-hidden="true" />
                <span>1. Type of support needed</span>
              </legend>
              <div className="premium-guide-options">
                {SUPPORT_OPTIONS.map((option) => {
                  const active = option.id === supportId;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setSupportId(option.id)}
                      aria-pressed={active}
                      className={active ? "premium-guide-chip is-active" : "premium-guide-chip"}
                    >
                      <span className="premium-guide-chip-title">{option.label}</span>
                      <span className="premium-guide-chip-desc">{option.summary}</span>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <fieldset className="premium-guide-group">
              <legend className="premium-guide-legend">
                <MapPin aria-hidden="true" />
                <span>2. Sydney region</span>
              </legend>
              <div className="premium-guide-regions">
                {REGION_OPTIONS.map((region) => {
                  const active = region.slug === regionSlug;
                  return (
                    <button
                      key={region.slug}
                      type="button"
                      onClick={() => setRegionSlug(region.slug)}
                      aria-pressed={active}
                      className={active ? "premium-guide-pill is-active" : "premium-guide-pill"}
                    >
                      {region.label}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <div className="premium-guide-result" aria-live="polite">
              <p className="premium-guide-result-kicker">Matching pages for your area</p>
              <h3>
                {selectedSupport.label} in {selectedRegion.label}
              </h3>
              <p className="premium-guide-suburbs">
                Including {selectedRegion.suburbs} and nearby suburbs.
              </p>

              <div className="premium-guide-links">
                {regionalServiceHref ? (
                  <Link href={regionalServiceHref} className="premium-text-link">
                    <span>
                      {selectedSupport.label} in {selectedRegion.label}
                    </span>
                    <ArrowUpRight aria-hidden="true" />
                  </Link>
                ) : null}
                <Link href={selectedSupport.serviceHref} className="premium-text-link">
                  <span>{selectedSupport.serviceLinkLabel}</span>
                  <ArrowUpRight aria-hidden="true" />
                </Link>
                {selectedSupport.extraHref && selectedSupport.extraLabel ? (
                  <Link href={selectedSupport.extraHref} className="premium-text-link">
                    <span>{selectedSupport.extraLabel}</span>
                    <ArrowUpRight aria-hidden="true" />
                  </Link>
                ) : null}
                <Link href={areaHref} className="premium-text-link">
                  <span>{selectedRegion.label} service area guide</span>
                  <ArrowUpRight aria-hidden="true" />
                </Link>
              </div>

              <div className="premium-guide-prep">
                <p className="premium-guide-prep-label">Helpful to have ready</p>
                <p>{selectedSupport.prepNote}</p>
              </div>

              <div className="premium-guide-actions">
                <Link href="/contact" className="premium-button">
                  <span>Open enquiry page</span>
                  <ArrowUpRight aria-hidden="true" />
                </Link>
                <a href={SITE.phoneHref} className="premium-button premium-button-secondary">
                  <span className="premium-guide-phone-inline">
                    <Phone aria-hidden="true" />
                    Call {SITE.phone}
                  </span>
                </a>
              </div>
              <p className="premium-guide-note">
                Office hours: {SITE.officeHours}. No obligation, our team will talk through your care needs with you.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
