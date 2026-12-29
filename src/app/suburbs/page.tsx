import "../premium-discovery.css";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Heading } from "@/components/ui/Heading";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CTA_LINKS } from "@/lib/constants";
import { createMetadata } from "@/lib/metadata";
import { INTEGRATIONS } from "@/config/integrations";
import { getBreadcrumbListSchema } from "@/lib/schema";
import { SUBURBS } from "@/content/suburbs";
import { AREAS_SERVED } from "@/content/areas-served";
import { NEARBY_SUBURB_PAGE_SLUGS } from "@/content/nearby-suburbs";
import { ArrowRight, MapPin } from "lucide-react";

const canonical = `${INTEGRATIONS.siteUrl}/suburbs`;

export const dynamic = "force-static";

export const metadata = createMetadata({
  title: "Sydney Suburbs We Serve",
  description:
    "Suburb pages for in-home nursing across the Lower North Shore, Inner West and nearby suburbs kept for now. NDIS, DVA, aged care and private care.",
  canonical,
});

const breadcrumbItems = [
  { name: "Home", item: "/" },
  { name: "Suburbs", item: "/suburbs" },
];

const nearbyPages = SUBURBS.filter((s) => (NEARBY_SUBURB_PAGE_SLUGS as readonly string[]).includes(s.slug));
const servedPages = SUBURBS.filter((s) => !(NEARBY_SUBURB_PAGE_SLUGS as readonly string[]).includes(s.slug));

export default function SuburbsIndexPage() {
  const schemas = [
    getBreadcrumbListSchema(breadcrumbItems),
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "In-Home Nursing by Sydney Suburb",
      url: canonical,
      description:
        "Suburb-level in-home nursing and care pages, listed by suburb with local hospitals, LGA, and neighbouring suburbs.",
      isPartOf: { "@type": "WebSite", url: INTEGRATIONS.siteUrl },
      hasPart: SUBURBS.map((s) => ({
        "@type": "WebPage",
        name: s.name,
        url: `${INTEGRATIONS.siteUrl}/suburbs/${s.slug}`,
      })),
    },
  ];

  return (
    <div className="premium-discovery premium-suburbs">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }}
      />

      <Section size="lg" variant="card" className="discovery-hero">
        <Container size="md">
          <Breadcrumbs includeSchema={false}
            items={[
              { label: "Home", href: "/" },
              { label: "Suburbs" },
            ]}
            className="discovery-breadcrumbs mb-8"
          />

          <span className="discovery-eyebrow mb-4 inline-flex items-center gap-2 rounded-full bg-primary/5 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-primary/80">
            <MapPin className="h-3 w-3" /> Suburbs we serve
          </span>

          <Heading
            level="h1"
            as="h1"
            className="font-[family-name:var(--font-serif)] text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight"
          >
            In-home nursing by Sydney suburb
          </Heading>

          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-foreground">
            Find the suburb you are looking for. Each suburb page lists the
            local LGA, nearby hospitals, and neighbouring suburbs. Service
            coverage is confirmed by the team for the Lower North Shore,
            Hunters Hill and surrounding areas, the Inner West, and the Eastern Suburbs.
          </p>
        </Container>
      </Section>

      <Section size="md" variant="default" className="discovery-directory">
        <Container size="md" className="space-y-10">
          {AREAS_SERVED.map((area) => {
            const suburbsInRegion = servedPages.filter((s) => s.region === area.region || (area.slug === "north-shore" && s.region === "North Shore") || (area.slug === "inner-west" && s.region === "Inner West"));
            if (suburbsInRegion.length === 0) return null;
            return (
              <section
                key={area.slug}
                id={area.slug}
                className="discovery-region scroll-mt-24"
              >
                <Heading
                  level="h2"
                  as="h2"
                  className="text-xl sm:text-2xl font-bold font-[family-name:var(--font-serif)] mb-4"
                >
                  {area.region}
                </Heading>
                <div className="discovery-suburb-grid grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {suburbsInRegion.map((s) => (
                    <Link
                      key={s.slug}
                      href={`/suburbs/${s.slug}`}
                      className="discovery-suburb-card group flex items-center justify-between rounded-xl border border-border/60 bg-card/40 px-4 py-3 transition hover:border-primary/40 hover:bg-card/70"
                    >
                      <span>
                        <span className="block text-sm font-semibold text-foreground">
                          {s.name}
                        </span>
                        <span className="block text-xs text-muted-foreground">
                          {s.lga}
                        </span>
                      </span>
                      <ArrowRight className="h-4 w-4 text-primary group-hover:translate-x-0.5 transition-transform" />
                    </Link>
                  ))}
                </div>
              </section>
            );
          })}

          {nearbyPages.length > 0 ? (
            <section id="nearby-suburbs-pending-client" className="discovery-region scroll-mt-24">
              <Heading
                level="h2"
                as="h2"
                className="text-xl sm:text-2xl font-bold font-[family-name:var(--font-serif)] mb-4"
              >
                Nearby suburb pages kept for now
              </Heading>
              <p className="mb-4 max-w-3xl text-base leading-relaxed text-muted-foreground">
                These pages stay published while the client confirms whether Randwick, Bondi and Sydney CBD should remain. They are listed here so the pages stay reachable.
              </p>
              <div className="discovery-suburb-grid grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {nearbyPages.map((s) => (
                  <Link
                    key={s.slug}
                    href={`/suburbs/${s.slug}`}
                    className="discovery-suburb-card group flex items-center justify-between rounded-xl border border-border/60 bg-card/40 px-4 py-3 transition hover:border-primary/40 hover:bg-card/70"
                  >
                    <span>
                      <span className="block text-sm font-semibold text-foreground">
                        {s.name}
                      </span>
                      <span className="block text-xs text-muted-foreground">
                        {s.lga}
                      </span>
                    </span>
                    <ArrowRight className="h-4 w-4 text-primary group-hover:translate-x-0.5 transition-transform" />
                  </Link>
                ))}
              </div>
            </section>
          ) : null}
        </Container>
      </Section>

      <Section size="md" variant="muted" className="discovery-cta">
        <Container size="md" className="text-center">
          <Heading
            level="h2"
            as="h2"
            className="text-2xl sm:text-3xl font-bold font-[family-name:var(--font-serif)]"
          >
            Suburb not listed?
          </Heading>
          <p className="mt-4 mx-auto max-w-2xl text-base text-muted-foreground">
            These are the suburbs with dedicated pages. If yours is not here, get in touch and the team will confirm coverage for your suburb.
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href={CTA_LINKS.requestCare.href}
              className="inline-flex h-11 items-center justify-center rounded-xl bg-primary px-6 text-sm font-medium text-primary-foreground transition hover:bg-primary/90"
            >
              {CTA_LINKS.requestCare.label}
            </Link>
            <Link
              href="/areas"
              className="inline-flex h-11 items-center justify-center rounded-xl border border-border px-6 text-sm font-medium text-foreground transition hover:bg-muted/50"
            >
              See all areas we serve
            </Link>
          </div>
        </Container>
      </Section>
    </div>
  );
}
