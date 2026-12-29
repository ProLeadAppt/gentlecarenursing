/**
 * Suburb-level location pages.
 *
 * Each /suburbs/[slug] page targets long-tail local search like
 * "in-home nursing Strathfield", "NDIS provider Manly", "DVA community
 * nursing Mosman". Those search lanes were previously covered only by
 * the broader /areas/[region] pages.
 *
 * Programmatic SEO done responsibly: each entry has real, suburb-specific
 * data (LGA, nearest hospitals, neighbouring suburbs, what makes nursing
 * care here distinct). The pages are not thin doorways. They have
 * substantive local content, link to the relevant region page for breadth,
 * and emit per-suburb PostalAddress, Place and FAQPage schema so AI
 * engines can bind Gentle Care to the location entity cleanly.
 *
 * Voice rules respected:
 *   - DVA wording exact when named
 *   - No outcome promises or boutique wording
 *   - Neutral enquiry wording without response-time promises
 *   - "Experienced nurses" / "skilled nurses" outside regulatory contexts
 *
 * Factual basis:
 *   - All suburbs are in our existing AREAS_SERVED list (no scope expansion)
 *   - Named hospitals are real Sydney hospitals serving each suburb
 *   - LGA names are current (post-amalgamation NSW Local Government Areas)
 *   - "Nearest hospital" reflects realistic proximity, not aspirational
 */

export interface SuburbFaq {
  id: string;
  question: string;
  answer: string;
}

export interface SuburbSection {
  heading: string;
  body: string;
}

export interface SuburbEntry {
  /** URL slug (lowercase, hyphenated) */
  slug: string;
  /** Suburb display name */
  name: string;
  /** Postcode, listed as a fact, helps disambiguate (some Sydney suburb names repeat) */
  postcode: string;
  /** NSW Local Government Area the suburb sits in */
  lga: string;
  /** Region this suburb belongs to in our existing AREAS_SERVED list */
  region: string;
  /** URL of the matching /areas/[slug] page */
  regionHref: string;
  /** Major hospitals nearest to (or commonly used by) residents */
  nearestHospitals: readonly string[];
  /** 2-3 neighbouring suburbs commonly searched together */
  neighbouringSuburbs: readonly string[];
  /** Distinctive one-line characterisation of who lives here (avoid stereotypes, keep factual) */
  localContext: string;
  /** Question-style local sections that cannot be swapped onto another suburb page */
  sections: readonly SuburbSection[];
  /** Visible FAQs that also feed FAQPage JSON-LD */
  faqs: readonly SuburbFaq[];
}

export const SUBURBS: readonly SuburbEntry[] = [
  // -------------------------------------------------------------------------
  // Inner West: where GCN office is based, so deepest coverage
  // -------------------------------------------------------------------------
  {
    slug: "north-strathfield",
    name: "North Strathfield",
    postcode: "2137",
    lga: "City of Canada Bay",
    region: "Inner West",
    regionHref: "/areas/inner-west",
    nearestHospitals: ["Concord Hospital", "Royal Prince Alfred Hospital (RPA)"],
    neighbouringSuburbs: ["Strathfield", "Concord", "Concord West"],
    localContext:
      "Gentle Care Nursing Services' office is at Level 1/5 George St, North Strathfield NSW 2137. North Strathfield is beside Strathfield and is not the same suburb. An enquiry should name North Strathfield if that is where visits would happen.",
    sections: [
      {
        heading: "What should a North Strathfield enquiry include?",
        body:
          "North Strathfield (2137) is in the City of Canada Bay and is grouped with the Inner West on this website. Share that care is needed in North Strathfield, the type of support requested and the preferred timing. Listing the office address does not mean visits are delivered from a clinic. The team still needs to confirm needs, funding, referral information and availability.",
      },
      {
        heading: "Is North Strathfield the same suburb as Strathfield?",
        body:
          "No. The published office address is Level 1/5 George St, North Strathfield NSW 2137. Strathfield is a neighbouring suburb with its own page. Concord and Concord West are also nearby. Name the suburb where care is needed.",
      },
      {
        heading: "Which hospitals are named for North Strathfield?",
        body:
          "This page names Concord Hospital and Royal Prince Alfred Hospital (RPA) as hospitals in the wider area. Those names are local reference only. They do not imply a partnership, affiliation or referral arrangement with Gentle Care Nursing Services.",
      },
      {
        heading: "Where can I read more about Inner West coverage from North Strathfield?",
        body:
          "The Inner West region page covers North Strathfield with Strathfield, Concord, Burwood, Rhodes, Five Dock, Drummoyne, Abbotsford and Balmain. Strathfield, Concord, Concord West and Burwood have suburb pages. If visits are needed in another Inner West suburb, name that suburb in the enquiry.",
      },
    ],
    faqs: [
      {
        id: "north-strathfield-care",
        question: "Does Gentle Care Nursing Services take enquiries for North Strathfield?",
        answer:
          "Gentle Care Nursing Services takes enquiries for in-home nursing and personal care in North Strathfield (2137, City of Canada Bay). Whether care can be arranged depends on needs, funding, referral information and availability.",
      },
      {
        id: "north-strathfield-office",
        question: "Is the Gentle Care Nursing Services office in North Strathfield?",
        answer:
          "Yes. The published office address is Level 1/5 George St, North Strathfield NSW 2137. If visits are needed in North Strathfield, name North Strathfield in the enquiry.",
      },
      {
        id: "north-strathfield-hospitals",
        question: "Which hospitals are listed on the North Strathfield page?",
        answer:
          "The North Strathfield page lists Concord Hospital and Royal Prince Alfred Hospital (RPA) for local reference. Naming a hospital does not mean Gentle Care Nursing Services has a partnership or referral arrangement with that hospital.",
      },
      {
        id: "north-strathfield-contact",
        question: "How do I enquire about care in North Strathfield?",
        answer:
          "Call Gentle Care Nursing Services on 1300 004 267, email info@gentlecarenursing.com.au, or use the Request Care form. Share that care is needed in North Strathfield, the type of support requested and your preferred timing.",
      },
    ],
  },
  {
    slug: "concord-west",
    name: "Concord West",
    postcode: "2138",
    lga: "City of Canada Bay",
    region: "Inner West",
    regionHref: "/areas/inner-west",
    nearestHospitals: ["Concord Hospital", "Royal Prince Alfred Hospital (RPA)"],
    neighbouringSuburbs: ["Concord", "North Strathfield", "Rhodes"],
    localContext:
      "Concord West is a City of Canada Bay suburb beside Concord. Concord Hospital is on Hospital Road in Concord. Mentioning the hospital here provides local context and does not imply a partnership or referral arrangement with Gentle Care Nursing Services.",
    sections: [
      {
        heading: "What should a Concord West enquiry include?",
        body:
          "Concord West (2138) is in the City of Canada Bay and is grouped with the Inner West. Share that care is needed in Concord West, the type of support requested and the preferred timing. The team can then discuss needs, funding, referral information and availability.",
      },
      {
        heading: "How is Concord West different from Concord?",
        body:
          "Concord West sits beside Concord. Both are in the City of Canada Bay. Concord has its own suburb page. North Strathfield, where the office is located, is also nearby. Name Concord West if that is where visits would happen.",
      },
      {
        heading: "Which hospitals are named for Concord West?",
        body:
          "This page names Concord Hospital and Royal Prince Alfred Hospital (RPA) as hospitals in the wider area. Those names are local reference only. They do not imply a partnership or referral arrangement with Gentle Care Nursing Services.",
      },
      {
        heading: "Where can I read more about Inner West coverage from Concord West?",
        body:
          "The Inner West region page covers Concord West with North Strathfield, Strathfield, Concord, Burwood, Rhodes, Five Dock, Drummoyne, Abbotsford and Balmain. Concord, North Strathfield, Strathfield and Burwood have suburb pages.",
      },
    ],
    faqs: [
      {
        id: "concord-west-care",
        question: "Does Gentle Care Nursing Services take enquiries for Concord West?",
        answer:
          "Gentle Care Nursing Services takes enquiries for in-home nursing and personal care in Concord West (2138, City of Canada Bay). Whether care can be arranged depends on needs, funding, referral information and availability.",
      },
      {
        id: "concord-west-concord",
        question: "Is Concord West the same suburb as Concord?",
        answer:
          "No. Concord West (2138) sits beside Concord. Concord has its own suburb page. Name Concord West if that is where care is needed.",
      },
      {
        id: "concord-west-hospitals",
        question: "Which hospitals are listed on the Concord West page?",
        answer:
          "The Concord West page lists Concord Hospital and Royal Prince Alfred Hospital (RPA) for local reference. Naming a hospital does not mean Gentle Care Nursing Services has a partnership or referral arrangement with that hospital.",
      },
      {
        id: "concord-west-contact",
        question: "How do I enquire about care in Concord West?",
        answer:
          "Call Gentle Care Nursing Services on 1300 004 267, email info@gentlecarenursing.com.au, or use the Request Care form. Share that care is needed in Concord West, the type of support requested and your preferred timing.",
      },
    ],
  },
  {
    slug: "strathfield",
    name: "Strathfield",
    postcode: "2135",
    lga: "Strathfield Council",
    region: "Inner West",
    regionHref: "/areas/inner-west",
    nearestHospitals: ["Concord Hospital", "Royal Prince Alfred Hospital (RPA)", "Sydney Adventist Hospital"],
    neighbouringSuburbs: ["Homebush", "Burwood", "North Strathfield"],
    localContext:
      "Gentle Care Nursing Services' office is at Level 1/5 George Street in North Strathfield, not in Strathfield. If you are arranging care in Strathfield, share the suburb where care is needed, the type of support requested and your preferred timing so the team can discuss whether it can assist.",
    sections: [
      {
        heading: "What community nursing care can I ask about in Strathfield?",
        body:
          "Gentle Care Nursing Services takes enquiries for community nursing care in Strathfield (2135), a Strathfield Council suburb in the Inner West. Community nursing here means nursing at home, including wound care, medication support, health monitoring and related personal care. People usually ask about NDIS supports, DVA Community Nursing for eligible Veteran Card holders, aged care at home, or privately funded nursing. Care still depends on individual needs, funding requirements, referral information and current availability. The Inner West region page also covers Burwood, Ashfield, Concord, Homebush and Croydon.",
      },
      {
        heading: "Is Strathfield the same suburb as the North Strathfield office?",
        body:
          "No. The published office address is Level 1/5 George St, North Strathfield NSW 2137. North Strathfield sits beside Strathfield and is a different suburb. An enquiry for visits in Strathfield should name Strathfield, the care needed and the preferred timing. Listing the office address does not mean care is delivered from a clinic in Strathfield itself.",
      },
      {
        heading: "Which hospitals are named for people arranging community nursing in Strathfield?",
        body:
          "This Strathfield page names Concord Hospital, Royal Prince Alfred Hospital (RPA) and Sydney Adventist Hospital as hospitals in the wider area. Those names are local reference only. They do not imply a partnership, affiliation or referral arrangement with Gentle Care Nursing Services. If community nursing care is being arranged after a hospital stay, ask the treating team what follow-up information a home nursing provider may need. Include the Strathfield address suburb, the support requested and the preferred timing when you contact the team.",
      },
      {
        heading: "Where can I read more about Inner West coverage from Strathfield?",
        body:
          "The Inner West region page covers Strathfield with Burwood, Ashfield, Concord, Homebush and Croydon. Concord and Burwood have their own suburb pages. Homebush, Ashfield and Croydon do not. If visits are needed in one of those suburbs, name that suburb in the enquiry. The North Strathfield office address remains Level 1/5 George St, North Strathfield NSW 2137, and it should not be copied into an enquiry as if it were a Strathfield care address.",
      },
    ],
    faqs: [
      {
        id: "strathfield-care",
        question: "Does Gentle Care Nursing Services provide community nursing care in Strathfield?",
        answer:
          "Gentle Care Nursing Services takes enquiries for community nursing care and personal care in Strathfield (2135, Strathfield Council). Community nursing care means nursing at home. The team can discuss NDIS, DVA Community Nursing, aged care or private support. Whether care can be arranged depends on needs, funding, referral information and availability.",
      },
      {
        id: "strathfield-office",
        question: "Is the Gentle Care Nursing Services office in Strathfield?",
        answer:
          "No. The office is at Level 1/5 George St, North Strathfield NSW 2137. North Strathfield is beside Strathfield and is not the same suburb. If visits are needed in Strathfield, name Strathfield in the enquiry.",
      },
      {
        id: "strathfield-hospitals",
        question: "Which hospitals are listed on the Strathfield page?",
        answer:
          "The Strathfield page lists Concord Hospital, Royal Prince Alfred Hospital (RPA) and Sydney Adventist Hospital for local reference. Naming a hospital does not mean Gentle Care Nursing Services has a partnership or referral arrangement with that hospital.",
      },
      {
        id: "strathfield-contact",
        question: "How do I enquire about community nursing care in Strathfield?",
        answer:
          "Call Gentle Care Nursing Services on 1300 004 267, email info@gentlecarenursing.com.au, or use the Request Care form. Share that community nursing care is needed in Strathfield, the type of support requested and your preferred timing so the team can discuss whether it can assist.",
      },
    ],
  },
  {
    slug: "concord",
    name: "Concord",
    postcode: "2137",
    lga: "City of Canada Bay",
    region: "Inner West",
    regionHref: "/areas/inner-west",
    nearestHospitals: ["Concord Hospital", "Royal Prince Alfred Hospital (RPA)"],
    neighbouringSuburbs: ["North Strathfield", "Burwood", "Strathfield"],
    localContext:
      "If you are arranging in-home care in Concord after a hospital stay, ask the treating team what follow-up care and referral information may be needed. Concord Hospital is on Hospital Road. Mentioning the hospital here provides local context and does not imply a partnership or referral arrangement with Gentle Care Nursing Services.",
    sections: [
      {
        heading: "What should a Concord enquiry include after a hospital stay?",
        body:
          "If you are arranging in-home care in Concord (2137, City of Canada Bay) after a hospital stay, ask the treating team what follow-up care and referral information may be needed. Concord Hospital is on Hospital Road in Concord. Gentle Care Nursing Services can then discuss the care requested, funding pathway and timing. A hospital name on this page is local context only and is not a partnership or referral arrangement.",
      },
      {
        heading: "How is Concord different from nearby Inner West suburbs?",
        body:
          "Concord sits in the City of Canada Bay, while neighbouring Strathfield is in Strathfield Council and Burwood is in Burwood Council. North Strathfield is also nearby and is the suburb that holds the Gentle Care Nursing Services office at Level 1/5 George St. An enquiry should name Concord if that is where visits would happen, rather than assuming the office suburb is the care suburb.",
      },
      {
        heading: "Which funding pathways can Concord families ask about?",
        body:
          "Concord enquiries can cover NDIS in-home nursing, DVA Community Nursing for eligible Veteran Card holders, aged care at home, or privately funded nursing. Eligibility for DVA or NDIS is decided by those schemes, not by this page. The team will need to confirm whether the requested care and timing can be accommodated. Concord enquiries should also name Concord rather than a neighbouring suburb if that is where visits would happen. Call 1300 004 267 if you want to talk through the request.",
      },
      {
        heading: "How does Concord sit beside North Strathfield and Burwood?",
        body:
          "Concord shares the 2137 postcode with the North Strathfield office suburb, but they are different places. North Strathfield holds Level 1/5 George St. Burwood is a neighbouring suburb with its own page and its own council, Burwood Council. Strathfield is also nearby and has its own page. A Concord enquiry should keep those names separate so the team knows where care is needed.",
      },
    ],
    faqs: [
      {
        id: "concord-hospital",
        question: "Where is Concord Hospital in relation to this Concord page?",
        answer:
          "Concord Hospital is on Hospital Road in Concord. This page names the hospital so people arranging care in Concord can recognise the local health setting. Naming it does not imply a partnership or referral arrangement with Gentle Care Nursing Services.",
      },
      {
        id: "concord-council",
        question: "Which council area is Concord in?",
        answer:
          "Concord (2137) is in the City of Canada Bay and sits in the Inner West region used on this website. Neighbouring suburbs named on this page are North Strathfield, Burwood and Strathfield.",
      },
      {
        id: "concord-after-hospital",
        question: "What should I ask the treating team before home nursing in Concord?",
        answer:
          "Ask the treating team what follow-up care and referral information may be needed after a hospital stay. Then contact Gentle Care Nursing Services on 1300 004 267 with the Concord address suburb, the care requested and the preferred timing.",
      },
      {
        id: "concord-office",
        question: "Is the Gentle Care Nursing Services office in Concord?",
        answer:
          "No. The published office address is Level 1/5 George St, North Strathfield NSW 2137. Concord is a neighbouring Inner West suburb. Name Concord in the enquiry if that is where care is needed.",
      },
    ],
  },
  {
    slug: "burwood",
    name: "Burwood",
    postcode: "2134",
    lga: "Burwood Council",
    region: "Inner West",
    regionHref: "/areas/inner-west",
    nearestHospitals: ["Concord Hospital", "Royal Prince Alfred Hospital (RPA)"],
    neighbouringSuburbs: ["Strathfield", "Croydon", "Ashfield"],
    localContext:
      "When enquiring about in-home care in Burwood, include the suburb where care is needed and the type of support requested. For a unit or apartment, practical access details such as stairs or lift access may help the team plan a discussion. The team will need to confirm whether the requested care and timing can be accommodated.",
    sections: [
      {
        heading: "What access details help a Burwood home care enquiry?",
        body:
          "Burwood (2134) is a Burwood Council suburb in the Inner West. When enquiring about in-home care here, include the suburb, the type of support requested and any practical access details. For a unit or apartment, stairs or lift access may help the team plan a discussion. Those details do not confirm that care can start. The team still needs to check needs, funding, referral information and availability.",
      },
      {
        heading: "Which nearby suburbs are named with Burwood?",
        body:
          "This Burwood page names Strathfield, Croydon and Ashfield as neighbouring suburbs. Strathfield has its own suburb page. Croydon and Ashfield are listed on the Inner West region page and do not have separate suburb pages. Concord Hospital and Royal Prince Alfred Hospital (RPA) are the hospitals named for the wider area. Those names are not a claim of a hospital partnership.",
      },
      {
        heading: "Who usually sends a Burwood enquiry?",
        body:
          "A Burwood resident, a family member, a support coordinator or a discharge planner can contact Gentle Care Nursing Services. Share whether the request is for NDIS, DVA Community Nursing, aged care at home or private nursing. DVA Community Nursing is for eligible Veteran Card holders and remains subject to DVA eligibility and clinical assessment. A Burwood enquiry can start with a call on 1300 004 267 or the Request Care form.",
      },
      {
        heading: "What Inner West pages sit next to Burwood?",
        body:
          "Strathfield has a suburb page. Croydon and Ashfield are named as neighbours and appear on the Inner West region page without separate suburb pages. Concord is also nearby and has its own page, even though it is not in the Burwood neighbour list. If the person lives in Croydon or Ashfield, name that suburb rather than only naming Burwood.",
      },
    ],
    faqs: [
      {
        id: "burwood-access",
        question: "What should I include in a Burwood in-home care enquiry?",
        answer:
          "Include that care is needed in Burwood, the type of support requested and your preferred timing. For a unit or apartment, stairs or lift access may help the team plan a discussion. Call 1300 004 267 or use the Request Care form.",
      },
      {
        id: "burwood-council",
        question: "Which council covers Burwood?",
        answer:
          "Burwood (2134) is in Burwood Council and is grouped with the Inner West on this website. Neighbouring suburbs named on this page are Strathfield, Croydon and Ashfield.",
      },
      {
        id: "burwood-hospitals",
        question: "Which hospitals are listed for Burwood?",
        answer:
          "The Burwood page lists Concord Hospital and Royal Prince Alfred Hospital (RPA) as hospitals in the wider area. Listing a hospital does not imply an affiliation or referral arrangement with Gentle Care Nursing Services.",
      },
      {
        id: "burwood-availability",
        question: "Does a Burwood enquiry confirm that care can start?",
        answer:
          "No. Gentle Care Nursing Services still needs to confirm whether the requested care and timing can be accommodated. Funding requirements, referral information and current availability all affect that discussion.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // North Shore
  // -------------------------------------------------------------------------
  {
    slug: "chatswood",
    name: "Chatswood",
    postcode: "2067",
    lga: "Willoughby City Council",
    region: "Lower North Shore",
    regionHref: "/areas/north-shore",
    nearestHospitals: ["Royal North Shore Hospital (RNSH)", "Macquarie University Hospital", "North Shore Private Hospital"],
    neighbouringSuburbs: ["Willoughby", "Lane Cove", "North Sydney"],
    localContext:
      "Chatswood is a major North Shore commercial and residential centre with a strong multicultural population, particularly Chinese and Korean. Residents typically access RNSH for major surgery and Macquarie University Hospital for specialist services.",
    sections: [
      {
        heading: "What local facts does the Chatswood page use?",
        body:
          "Chatswood (2067) is in Willoughby City Council and is grouped with the Lower North Shore on this website. The published local context describes Chatswood as a major North Shore commercial and residential centre with a strong multicultural population, particularly Chinese and Korean. Neighbouring suburbs named here are Willoughby, Lane Cove and North Sydney. North Sydney, Lane Cove, Willoughby and Neutral Bay are also on the Lower North Shore region page.",
      },
      {
        heading: "Which hospitals are named for Chatswood residents?",
        body:
          "This Chatswood page names Royal North Shore Hospital (RNSH), Macquarie University Hospital and North Shore Private Hospital. The existing local context says residents typically access RNSH for major surgery and Macquarie University Hospital for specialist services. Those statements are local reference. They do not mean Gentle Care Nursing Services is affiliated with those hospitals or receives priority referrals from them.",
      },
      {
        heading: "How can a Chatswood family ask about NDIS or aged care at home?",
        body:
          "A Chatswood enquiry can ask about NDIS in-home nursing, aged care at home, DVA Community Nursing or private nursing. Share the suburb, the support requested and the preferred timing. The Lower North Shore region page is the wider page if care is needed in Lane Cove, Willoughby or North Sydney rather than Chatswood itself. A Chatswood enquiry should still name Chatswood when that is the suburb where visits would happen.",
      },
      {
        heading: "Which Lower North Shore pages can I open from Chatswood?",
        body:
          "Mosman is the other Lower North Shore suburb with its own page. Willoughby, Lane Cove and North Sydney are named as Chatswood neighbours. Neutral Bay is on the Lower North Shore region page. If care is needed in Willoughby, Lane Cove, North Sydney or Neutral Bay, name that suburb. Chatswood remains the page for Chatswood addresses in Willoughby City Council.",
      },
    ],
    faqs: [
      {
        id: "chatswood-council",
        question: "Which council is Chatswood in?",
        answer:
          "Chatswood (2067) is in Willoughby City Council. On this website it is grouped with the Lower North Shore, alongside suburb pages for Mosman and region coverage that includes North Sydney, Lane Cove, Willoughby and Neutral Bay.",
      },
      {
        id: "chatswood-hospitals",
        question: "Which hospitals are listed on the Chatswood page?",
        answer:
          "The Chatswood page lists Royal North Shore Hospital (RNSH), Macquarie University Hospital and North Shore Private Hospital. Listing those hospitals does not imply an affiliation or referral arrangement with Gentle Care Nursing Services.",
      },
      {
        id: "chatswood-care",
        question: "Can I ask about NDIS nursing at home in Chatswood?",
        answer:
          "Yes. Gentle Care Nursing Services takes Chatswood enquiries about NDIS in-home nursing and personal care, as well as DVA Community Nursing, aged care and private support. The team still needs to confirm needs, funding and availability.",
      },
      {
        id: "chatswood-contact",
        question: "How do I contact Gentle Care Nursing Services about Chatswood?",
        answer:
          "Call 1300 004 267, email info@gentlecarenursing.com.au, or submit a Request Care enquiry. Name Chatswood as the suburb where care is needed so the team can discuss whether it can assist.",
      },
    ],
  },
  {
    slug: "mosman",
    name: "Mosman",
    postcode: "2088",
    lga: "Mosman Council",
    region: "Lower North Shore",
    regionHref: "/areas/north-shore",
    nearestHospitals: ["Royal North Shore Hospital (RNSH)", "North Shore Private Hospital", "Mater Hospital"],
    neighbouringSuburbs: ["Neutral Bay", "Cremorne", "North Sydney"],
    localContext:
      "Mosman has one of the highest proportions of older residents in Sydney, with established family homes and quieter streets that suit aged-in-place support. Many residents access private hospitals (Mater, North Shore Private) alongside public services at RNSH.",
    sections: [
      {
        heading: "Why does the Mosman page talk about ageing at home?",
        body:
          "Mosman (2088) is in Mosman Council. The published local context says Mosman has one of the highest proportions of older residents in Sydney, with established family homes and quieter streets that suit aged-in-place support. Gentle Care Nursing Services can discuss aged care at home, including personal care and nursing, without treating that local context as a promise that every request can be accepted.",
      },
      {
        heading: "Which hospitals are named on the Mosman page?",
        body:
          "This page names Royal North Shore Hospital (RNSH), North Shore Private Hospital and Mater Hospital. The existing local context says many residents access private hospitals (Mater, North Shore Private) alongside public services at RNSH. Those names help people place Mosman on the Lower North Shore. They are not a partnership claim.",
      },
      {
        heading: "Which nearby suburbs sit with Mosman?",
        body:
          "Neighbouring suburbs named on this page are Neutral Bay, Cremorne and North Sydney. Neutral Bay and North Sydney are also listed on the Lower North Shore region page. Cremorne does not have its own suburb page. If care is needed in one of those suburbs, name that suburb in the enquiry rather than only naming Mosman. Mosman remains the suburb page for Mosman Council addresses.",
      },
      {
        heading: "How is Mosman different from Chatswood on this website?",
        body:
          "Chatswood is in Willoughby City Council and is described as a commercial and residential centre. Mosman is its own council and is described through older residents and established family homes. Neutral Bay, Cremorne and North Sydney are the neighbours named on this Mosman page. Use the Mosman page when the care address is in Mosman, and name a neighbouring suburb if that is where visits would happen.",
      },
    ],
    faqs: [
      {
        id: "mosman-aged-care",
        question: "Can I ask about aged care at home in Mosman?",
        answer:
          "Yes. Gentle Care Nursing Services takes Mosman enquiries about aged care at home, including nursing and personal care. The published Mosman context notes a high proportion of older residents. Whether care can be arranged still depends on needs, funding and availability.",
      },
      {
        id: "mosman-council",
        question: "Is Mosman part of Willoughby City Council?",
        answer:
          "No. Mosman (2088) is in Mosman Council. Chatswood, the other Lower North Shore suburb with its own page, is in Willoughby City Council. Both sit in the Lower North Shore region used on this website.",
      },
      {
        id: "mosman-hospitals",
        question: "Which hospitals are listed for Mosman?",
        answer:
          "The Mosman page lists Royal North Shore Hospital (RNSH), North Shore Private Hospital and Mater Hospital. Listing a hospital does not imply an affiliation or referral arrangement with Gentle Care Nursing Services.",
      },
      {
        id: "mosman-contact",
        question: "How do I enquire about care in Mosman?",
        answer:
          "Call Gentle Care Nursing Services on 1300 004 267 or use the Request Care form. Name Mosman, the care requested and the preferred timing. The team can then discuss whether it can assist.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // Nearby suburb pages kept for now
  // -------------------------------------------------------------------------
  {
    slug: "bondi",
    name: "Bondi",
    postcode: "2026",
    lga: "Waverley Council",
    region: "Sydney CBD & East",
    regionHref: "/areas/sydney-cbd-east",
    nearestHospitals: ["St Vincent's Hospital", "Prince of Wales Hospital (POW)"],
    neighbouringSuburbs: ["Bondi Junction", "Bronte", "Tamarama"],
    localContext:
      "Bondi has a mix of long-term residents and a high proportion of older Australians in established homes near the beach. St Vincent's Hospital in Darlinghurst is the closest tertiary referral centre, particularly for palliative and cardiology services.",
    sections: [
      {
        heading: "What local context does the Bondi page publish?",
        body:
          "Bondi (2026) is in Waverley Council and is grouped with Sydney CBD and East. The published local context describes a mix of long-term residents and a high proportion of older Australians in established homes near the beach. Neighbouring suburbs named here are Bondi Junction, Bronte and Tamarama. Those neighbouring suburbs do not each have a separate page on this website.",
      },
      {
        heading: "Which hospitals are named for Bondi?",
        body:
          "This page names St Vincent's Hospital and Prince of Wales Hospital (POW). The existing local context says St Vincent's Hospital in Darlinghurst is the closest tertiary referral centre, particularly for palliative and cardiology services. Those names are local reference only. They do not imply that Gentle Care Nursing Services is partnered with either hospital.",
      },
      {
        heading: "How does Bondi differ from the Randwick page?",
        body:
          "Randwick is the other eastern suburb with its own page, and it is described through the Randwick health precinct. Bondi is described through Waverley Council, beachside homes and St Vincent's or Prince of Wales as the named hospitals. If care is needed in Bondi, name Bondi. If it is needed in Randwick, use the Randwick page and name Randwick. Bondi Junction, Bronte and Tamarama can be named in the enquiry when visits would happen there.",
      },
      {
        heading: "Which eastern suburb pages sit near Bondi?",
        body:
          "Randwick has its own page and is in Randwick City Council. Sydney CBD has its own page in the City of Sydney. Bondi Junction, Bronte and Tamarama are named as Bondi neighbours and do not have separate pages. Paddington and Woollahra are on the Sydney CBD and East region page. Name the suburb where care is needed.",
      },
    ],
    faqs: [
      {
        id: "bondi-council",
        question: "Which council is Bondi in?",
        answer:
          "Bondi (2026) is in Waverley Council. On this website it sits in the Sydney CBD and East region, with a separate suburb page from Randwick and from Sydney CBD.",
      },
      {
        id: "bondi-hospitals",
        question: "Which hospitals are listed for Bondi?",
        answer:
          "The Bondi page lists St Vincent's Hospital and Prince of Wales Hospital (POW). Listing a hospital does not imply an affiliation or referral arrangement with Gentle Care Nursing Services.",
      },
      {
        id: "bondi-home",
        question: "Can older residents in Bondi ask about nursing at home?",
        answer:
          "Yes. Gentle Care Nursing Services takes Bondi enquiries about in-home nursing and personal care, including aged care at home. The team still needs to confirm needs, funding, referral information and availability.",
      },
      {
        id: "bondi-contact",
        question: "How do I enquire about care in Bondi?",
        answer:
          "Call 1300 004 267, email info@gentlecarenursing.com.au, or use Request Care. Name Bondi as the suburb where care is needed, plus the support requested and preferred timing.",
      },
    ],
  },
  {
    slug: "randwick",
    name: "Randwick",
    postcode: "2031",
    lga: "Randwick City Council",
    region: "Sydney CBD & East",
    regionHref: "/areas/sydney-cbd-east",
    nearestHospitals: ["Prince of Wales Hospital (POW)", "Sydney Children's Hospital (Randwick)", "Royal Hospital for Women", "St Vincent's Hospital"],
    neighbouringSuburbs: ["Kingsford", "Coogee", "Kensington"],
    localContext:
      "Randwick is the centre of the Randwick health precinct: the Prince of Wales Hospital, Sydney Children's Hospital, and Royal Hospital for Women all sit within a few hundred metres.",
    sections: [
      {
        heading: "What is the Randwick health precinct named on this page?",
        body:
          "Randwick (2031) is in Randwick City Council. The published local context says Randwick is the centre of the Randwick health precinct, with Prince of Wales Hospital, Sydney Children's Hospital and Royal Hospital for Women close together. This page also names St Vincent's Hospital. Those names help locate Randwick. They do not mean Gentle Care Nursing Services has a partnership with the precinct.",
      },
      {
        heading: "Which neighbouring suburbs are named with Randwick?",
        body:
          "This page names Kingsford, Coogee and Kensington as neighbouring suburbs. They do not have their own suburb pages. The Sydney CBD and East region page also covers Paddington and Woollahra. If care is needed in Kingsford, Coogee or Kensington, name that suburb in the enquiry.",
      },
      {
        heading: "Can a Randwick enquiry cover children's or maternity follow-up at home?",
        body:
          "Sydney Children's Hospital and Royal Hospital for Women are named because they sit in the local precinct. This page does not claim a specialist children's or maternity nursing program. Any enquiry still needs the person's care needs, funding pathway, referral information and preferred timing so the team can discuss whether it can assist. Name Randwick when that is the suburb where care is needed.",
      },
      {
        heading: "Which neighbouring suburbs are listed with Randwick?",
        body:
          "Kingsford, Coogee and Kensington are the neighbours named on this page. They do not have their own suburb pages. Bondi is the other eastern beaches suburb page, in Waverley Council. If visits are needed in Kingsford, Coogee or Kensington, name that suburb rather than only naming Randwick.",
      },
    ],
    faqs: [
      {
        id: "randwick-precinct",
        question: "Which hospitals sit in the Randwick health precinct named on this page?",
        answer:
          "The Randwick page names Prince of Wales Hospital, Sydney Children's Hospital and Royal Hospital for Women as sitting close together in the local precinct, and it also names St Vincent's Hospital. Naming them does not imply a partnership with Gentle Care Nursing Services.",
      },
      {
        id: "randwick-council",
        question: "Which council covers Randwick?",
        answer:
          "Randwick (2031) is in Randwick City Council. Bondi, the other eastern beaches suburb page, is in Waverley Council. Both are grouped under Sydney CBD and East on this website.",
      },
      {
        id: "randwick-neighbours",
        question: "Which neighbouring suburbs are listed with Randwick?",
        answer:
          "This page lists Kingsford, Coogee and Kensington. If visits are needed in one of those suburbs, include that suburb name rather than only naming Randwick.",
      },
      {
        id: "randwick-contact",
        question: "How do I enquire about in-home care in Randwick?",
        answer:
          "Call Gentle Care Nursing Services on 1300 004 267 or use the Request Care form. Share that care is needed in Randwick, the type of support requested and the preferred timing.",
      },
    ],
  },
  {
    slug: "sydney-cbd",
    name: "Sydney CBD",
    postcode: "2000",
    lga: "City of Sydney",
    region: "Sydney CBD & East",
    regionHref: "/areas/sydney-cbd-east",
    nearestHospitals: ["St Vincent's Hospital", "Royal Prince Alfred Hospital (RPA)"],
    neighbouringSuburbs: ["Surry Hills", "Pyrmont", "Darlinghurst"],
    localContext:
      "Sydney CBD has a growing number of older residents in apartments, particularly in areas like Pyrmont, Darling Harbour, and the eastern fringe. St Vincent's Hospital is the closest major hospital for residents east of Pitt Street; RPA serves areas west of Central.",
    sections: [
      {
        heading: "Why does the Sydney CBD page mention apartments?",
        body:
          "Sydney CBD (2000) is in the City of Sydney. The published local context says the CBD has a growing number of older residents in apartments, particularly in areas like Pyrmont, Darling Harbour and the eastern fringe. For apartment visits, access details such as lift access, concierge or parking notes may help the team plan a discussion. Those details do not confirm that care can start.",
      },
      {
        heading: "Which hospital is named for different parts of the CBD?",
        body:
          "The existing Sydney CBD local context says St Vincent's Hospital is the closest major hospital for residents east of Pitt Street, and Royal Prince Alfred Hospital (RPA) serves areas west of Central. This page lists both hospitals. Naming them does not imply a partnership or referral arrangement with Gentle Care Nursing Services.",
      },
      {
        heading: "Which neighbouring places are named with Sydney CBD?",
        body:
          "This page names Surry Hills, Pyrmont and Darlinghurst. Surry Hills is also listed on the Sydney CBD and East region page. Pyrmont and Darlinghurst do not have their own suburb pages. If care is needed in one of those places, name that place in the enquiry. Sydney CBD apartment access notes can be included when they are relevant to the discussion.",
      },
      {
        heading: "Which nearby pages can I open from Sydney CBD?",
        body:
          "Surry Hills is named as a neighbour and is also listed on the Sydney CBD and East region page. Pyrmont and Darlinghurst are named here without their own suburb pages. Bondi and Randwick have separate pages further east. If care is needed in Surry Hills, Pyrmont or Darlinghurst, name that place in the enquiry.",
      },
    ],
    faqs: [
      {
        id: "sydney-cbd-apartments",
        question: "What should I include if care is needed in a Sydney CBD apartment?",
        answer:
          "Name Sydney CBD or the more specific place such as Pyrmont, the care requested and the preferred timing. Lift, concierge or parking details may help Gentle Care Nursing Services plan a discussion. Call 1300 004 267 or use Request Care.",
      },
      {
        id: "sydney-cbd-hospitals",
        question: "Which hospitals are listed for Sydney CBD?",
        answer:
          "The Sydney CBD page lists St Vincent's Hospital and Royal Prince Alfred Hospital (RPA). The local context uses Pitt Street and Central as reference points. Listing a hospital does not imply an affiliation with Gentle Care Nursing Services.",
      },
      {
        id: "sydney-cbd-council",
        question: "Which council covers Sydney CBD?",
        answer:
          "Sydney CBD (2000) is in the City of Sydney. Bondi and Randwick are in the same website region, Sydney CBD and East, but they have different councils and separate suburb pages.",
      },
      {
        id: "sydney-cbd-care",
        question: "Can I ask about in-home nursing in Sydney CBD?",
        answer:
          "Yes. Gentle Care Nursing Services takes Sydney CBD enquiries for in-home nursing and personal care across NDIS, DVA Community Nursing, aged care and private pathways. Availability still has to be confirmed.",
      },
    ],
  },

] as const;

export function getSuburbBySlug(slug: string): SuburbEntry | undefined {
  return SUBURBS.find((s) => s.slug === slug);
}

export function getAllSuburbSlugs(): string[] {
  return SUBURBS.map((s) => s.slug);
}
