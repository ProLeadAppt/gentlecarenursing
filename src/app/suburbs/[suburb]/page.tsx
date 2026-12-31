import "../../premium-locality.css";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Heading } from "@/components/ui/Heading";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CTA_LINKS, SITE } from "@/lib/constants";
import { createMetadata } from "@/lib/metadata";
import { INTEGRATIONS } from "@/config/integrations";
import { getBreadcrumbListSchema, getFaqSchema } from "@/lib/schema";
import {
  SUBURBS,
  getAllSuburbSlugs,
  getSuburbBySlug,
} from "@/content/suburbs";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight, MapPin, Hospital, Building2 } from "lucide-react";

type Props = { params: Promise<{ suburb: string }> };

function suburbMetaTitle(entry: { slug: string; name: string }): string {
  if (entry.slug === "manly") return "In-Home Nurse Manly Sydney";
  if (entry.slug === "strathfield") return "Community Nursing Strathfield";
  return `In-Home Nursing ${entry.name}`;
}

function suburbMetaDescription(entry: { slug: string; name: string; postcode: string; lga: string; region: string }): string {
  if (entry.slug === "manly") {
    return "In-home nurse visits in Manly on the Northern Beaches, Sydney. Ask about NDIS, DVA, aged care or private care in Manly 2095.";
  }
  if (entry.slug === "strathfield") {
    return "Community nursing care in Strathfield for NDIS, DVA, aged care or private support. Enquire about availability in Strathfield 2135.";
  }
  const current = `Explore in-home nursing and care options in ${entry.name} (${entry.postcode}, ${entry.lga}). Enquire about care needs, funding and availability in the wider ${entry.region}.`;
  if (current.length <= 155) return current;
  return `In-home nursing and care in ${entry.name} (${entry.postcode}, ${entry.lga}). Ask about NDIS, DVA, aged care or private support in ${entry.region}.`;
}

function suburbH1(entry: { slug: string; name: string }): string {
  if (entry.slug === "manly") return "In-Home Nurse and Care in Manly";
  if (entry.slug === "strathfield") return "Community Nursing Care in Strathfield";
  return `In-Home Nursing & Care in ${entry.name}`;
}

export async function generateStaticParams() {
  return getAllSuburbSlugs().map((suburb) => ({ suburb }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { suburb } = await params;
  const entry = getSuburbBySlug(suburb);
  if (!entry) return {};

  const northStrathfieldTitle = "In-Home Nursing North Strathfield | Gentle Care";
  const northStrathfieldDescription =
    "In-home nursing and personal care in North Strathfield (2137, City of Canada Bay). Ask about NDIS, DVA, aged care or private support. Call 1300 004 267.";

  const metadata = createMetadata({
    title: entry.slug === "north-strathfield" ? northStrathfieldTitle : suburbMetaTitle(entry),
    description: entry.slug === "north-strathfield" ? northStrathfieldDescription : suburbMetaDescription(entry),
    canonical: `${INTEGRATIONS.siteUrl}/suburbs/${entry.slug}`,
  });

  if (entry.slug === "north-strathfield") {
    return { ...metadata, title: { absolute: northStrathfieldTitle } };
  }
  return metadata;
}

/**
 * /suburbs/[suburb]: long-tail suburb-level location page.
 *
 * Each page targets a specific Sydney suburb's search lane (for example
 * "in-home nursing Strathfield" or "NDIS provider Manly") with substantive
 * local content: LGA, nearest hospitals, neighbouring suburbs, question
 * headings and visible FAQs. Page emits per-suburb Place schema and
 * FAQPage schema so AI engines can bind Gentle Care to the location
 * entity cleanly.
 *
 * Internally links to:
 *   - The relevant /areas/[region] page for regional context
 *   - The relevant service pages (NDIS, DVA, aged-care, private nursing)
 */

export default async function SuburbPage({ params }: Props) {
  const { suburb } = await params;
  const entry = getSuburbBySlug(suburb);
  if (!entry) notFound();

  const canonical = `${INTEGRATIONS.siteUrl}/suburbs/${entry.slug}`;

  const schemas = [
    getBreadcrumbListSchema([
      { name: "Home", item: "/" },
      { name: "Suburbs", item: "/suburbs" },
      { name: entry.name, item: `/suburbs/${entry.slug}` },
    ]),
    // Place schema binds the suburb to Gentle Care as an areaServed.
    // AI engines use this for "is X provider serving Y suburb" lookups.
    {
      "@context": "https://schema.org",
      "@type": "Place",
      "@id": `${canonical}#place`,
      name: entry.name,
      address: {
        "@type": "PostalAddress",
        addressLocality: entry.name,
        addressRegion: "NSW",
        postalCode: entry.postcode,
        addressCountry: "AU",
      },
      containedInPlace: {
        "@type": "AdministrativeArea",
        name: entry.lga,
      },
    },
    // Service scoped to this suburb: the actual citable claim that
    // GCN serves this specific suburb, with the provider linked back to the
    // Organization @id so the entity graph stays connected.
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: `In-home nursing in ${entry.name}, Sydney`,
      description: `In-home nursing and personal care enquiries for ${entry.name} (${entry.postcode}, ${entry.lga}). Discuss clinical suitability, funding arrangements, availability and referral requirements with the team.`,
      url: canonical,
      areaServed: {
        "@id": `${canonical}#place`,
      },
      provider: {
        "@id": `${INTEGRATIONS.siteUrl}/#organization`,
      },
    },
    getFaqSchema(entry.faqs.map((item) => ({ question: item.question, answer: item.answer }))),
  ];

  return (
    <>
      <div className="premium-locality premium-locality-suburb">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }}
      />

      <Section size="lg" variant="card" className="locality-hero">
        <Container size="md">
          <Breadcrumbs
            includeSchema={false}
            items={[
              { label: "Home", href: "/" },
              { label: "Suburbs", href: "/suburbs" },
              { label: entry.name },
            ]}
            className="locality-breadcrumbs mb-8"
          />

          <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/5 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-primary/80">
            <MapPin className="h-3 w-3" /> {entry.region}
          </span>

          <Heading
            level="h1"
            as="h1"
            className="font-[family-name:var(--font-serif)] text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight"
          >
            {suburbH1(entry)}
          </Heading>

          <p className="locality-intro mt-6 max-w-3xl text-lg leading-relaxed text-foreground">
            {entry.slug === "manly"
              ? "Gentle Care Nursing Services takes enquiries for an in-home nurse in Manly (2095), a Northern Beaches Council suburb in Sydney. Contact the team to discuss NDIS, DVA Community Nursing, aged care or privately funded nursing in Manly. Care arrangements depend on individual needs, funding requirements, referral information and current availability."
              : entry.slug === "strathfield"
                ? "Gentle Care Nursing Services takes enquiries for community nursing care in Strathfield (2135), a Strathfield Council suburb in the Inner West. Contact the team to discuss NDIS, DVA Community Nursing, aged care or privately funded nursing at home in Strathfield. Care arrangements depend on individual needs, funding requirements, referral information and current availability."
                : `Gentle Care Nursing Services provides in-home nursing and personal care in ${entry.name} (${entry.postcode}), a ${entry.lga} suburb in the ${entry.region}. Contact the team to discuss NDIS, DVA Community Nursing, aged care or privately funded support. Care arrangements depend on individual needs, funding requirements, referral information and current availability.`}
          </p>

          <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted-foreground">
            {entry.localContext}
          </p>
        </Container>
      </Section>

      <Section size="md" variant="default" className="locality-facts">
        <Container size="md">
          <div className="locality-facts-grid grid gap-6 md:grid-cols-2">
            <SuburbFactCard
              icon={<MapPin className="h-4 w-4" />}
              title="Local government area"
              body={entry.lga}
              footnote={`${entry.name} ${entry.postcode}`}
            />
            <SuburbFactCard
              icon={<Building2 className="h-4 w-4" />}
              title="Wider region"
              body={entry.region}
              footnote={
                <Link href={entry.regionHref} className="text-primary hover:underline">
                  See all of {entry.region}
                </Link>
              }
            />
            <SuburbFactCard
              icon={<Hospital className="h-4 w-4" />}
              title="Hospitals in the wider area"
              body={
                <ul className="space-y-1">
                  {entry.nearestHospitals.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              }
              footnote="For local reference. Listing a hospital does not imply an affiliation or referral arrangement."
            />
            <SuburbFactCard
              icon={<MapPin className="h-4 w-4" />}
              title="Neighbouring suburbs we also serve"
              body={entry.neighbouringSuburbs.join(", ")}
            />
          </div>
        </Container>
      </Section>

      {entry.sections.map((section) => (
        <Section key={section.heading} size="md" variant="default" className="locality-guides">
          <Container size="md">
            <Heading
              level="h2"
              as="h2"
              className="text-2xl sm:text-3xl font-bold font-[family-name:var(--font-serif)] mb-6"
            >
              {section.heading}
            </Heading>
            <p className="max-w-3xl text-base leading-relaxed text-muted-foreground">
              {section.body}
            </p>
          </Container>
        </Section>
      ))}

      <Section size="md" variant="muted" className="locality-guides">
        <Container size="md">
          <Heading
            level="h2"
            as="h2"
            className="text-2xl sm:text-3xl font-bold font-[family-name:var(--font-serif)] mb-6"
          >
            Which in-home care options can I ask about in {entry.name}?
          </Heading>
          <p className="mb-8 max-w-3xl text-base leading-relaxed text-muted-foreground">
            Whether you&apos;re a {entry.name} resident, a family member organising
            care, a support coordinator, or a discharge planner, contact the
            team to discuss the care needed and any referral requirements.
          </p>

          <div className="locality-guide-grid grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { href: "/ndis", label: "NDIS in-home nursing" },
              { href: "/dva", label: "DVA Community Nursing" },
              { href: "/aged-care", label: "Aged care at home" },
              { href: "/private-nursing", label: "Private in-home nursing" },
              { href: "/services/nursing-care", label: "General nursing care" },
              { href: "/services/complex-care", label: "Complex care" },
              // 2026-06-10: /services/palliative-care hidden from internal
              // links per Gemma's brief (the page still exists and is still
              // served for SEO/backlink equity).
              { href: "/services/post-hospital-care", label: "Post-hospital care" },
            ].map((s) => (
              <Link
                key={s.href}
                href={s.href}
                className="group flex items-center justify-between rounded-xl border border-border/60 bg-card/40 px-4 py-3 text-sm font-semibold text-foreground transition hover:border-primary/40 hover:bg-card/70"
              >
                <span>{s.label}</span>
                <ArrowRight className="h-4 w-4 text-primary group-hover:translate-x-0.5 transition-transform" />
              </Link>
            ))}
          </div>
        </Container>
      </Section>

      {/* seo-game-plan-section-4:start */}
      <section id="seo-pathway-links" className="border-y border-border/40 bg-white py-16">
        <Container size="md">
          {entry.slug === "strathfield" ? (
            <>
              <Heading
                level="h2"
                as="h2"
                className="text-2xl sm:text-3xl font-bold font-[family-name:var(--font-serif)] mb-6"
              >
                What is community nursing care in Strathfield?
              </Heading>
              <p className="max-w-3xl text-base leading-relaxed text-muted-foreground">
                <Link href="/community-nursing" className="font-semibold text-primary underline underline-offset-4">
                  Community nursing in Strathfield
                </Link>
                {" "}is community nursing care at home for people in Strathfield. It may be arranged through NDIS, DVA, aged care, or private payment, depending on eligibility and availability.
              </p>
            </>
          ) : (
            <Heading
              level="h2"
              as="h2"
              className="text-2xl sm:text-3xl font-bold font-[family-name:var(--font-serif)] mb-6"
            >
              Which nearby suburb pages can I open from {entry.name}?
            </Heading>
          )}
          <nav aria-label={`Other suburb pages near ${entry.name}`} className="mt-6">
            <ul className="flex flex-wrap gap-3">
              {SUBURBS.filter((suburb) => suburb.region === entry.region && suburb.slug !== entry.slug).map((suburb) => (
                <li key={suburb.slug}>
                  <Link href={`/suburbs/${suburb.slug}`} className="inline-flex rounded-full border border-border px-4 py-2 text-sm font-semibold text-primary underline underline-offset-4">
                    {suburb.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </Container>
      </section>
      {/* seo-game-plan-section-4:end */}

      <Section size="md" variant="default" className="locality-guides">
        <Container size="md">
          <Heading
            level="h2"
            as="h2"
            className="text-2xl sm:text-3xl font-bold font-[family-name:var(--font-serif)] mb-6"
          >
            Questions about in-home care in {entry.name}
          </Heading>
          <div className="space-y-6">
            {entry.faqs.map((item) => (
              <article key={item.id}>
                <Heading
                  level="h3"
                  as="h3"
                  className="text-xl font-bold font-[family-name:var(--font-serif)] mb-2"
                >
                  {item.question}
                </Heading>
                <p className="max-w-3xl text-base leading-relaxed text-muted-foreground">
                  {item.answer}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section size="md" variant="default" className="locality-cta">
        <Container size="md" className="text-center">
          <Heading
            level="h2"
            as="h2"
            className="text-2xl sm:text-3xl font-bold font-[family-name:var(--font-serif)]"
          >
            How do I arrange in-home care in {entry.name}?
          </Heading>
          <p className="mt-4 mx-auto max-w-2xl text-base text-muted-foreground">
            Submit an enquiry or call us on{" "}
            <a href={SITE.phoneHref} className="font-semibold text-primary hover:underline">
              {SITE.phone}
            </a>
            . Share your suburb, care needs and preferred timing so the team
            can discuss whether it can assist.
          </p>
          <div className="locality-actions mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href={CTA_LINKS.requestCare.href}
              className="inline-flex h-11 items-center justify-center rounded-xl bg-primary px-6 text-sm font-medium text-primary-foreground transition hover:bg-primary/90"
            >
              {CTA_LINKS.requestCare.label}
            </Link>
            <Link
              href={CTA_LINKS.contact.href}
              className="inline-flex h-11 items-center justify-center rounded-xl border border-border px-6 text-sm font-medium text-foreground transition hover:bg-muted/50"
            >
              {CTA_LINKS.contact.label}
            </Link>
          </div>
        </Container>
      </Section>
      </div>
    </>
  );
}

function SuburbFactCard({
  icon,
  title,
  body,
  footnote,
}: {
  icon: React.ReactNode;
  title: string;
  body: React.ReactNode;
  footnote?: React.ReactNode;
}) {
  return (
    <div className="locality-fact-card rounded-2xl border border-border/60 bg-card/40 p-6">
      <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-primary/70">
        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary/10 text-primary">
          {icon}
        </span>
        {title}
      </div>
      <div className="mt-3 text-base font-semibold text-foreground">{body}</div>
      {footnote && (
        <div className="mt-2 text-sm text-muted-foreground">{footnote}</div>
      )}
    </div>
  );
}

// Only the explicitly generated content URLs are valid in this route family.
export const dynamicParams = false;
