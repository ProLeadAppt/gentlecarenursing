import "../premium-information.css";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Heading } from "@/components/ui/Heading";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CTA_LINKS } from "@/lib/constants";
import { createMetadata } from "@/lib/metadata";
import { AREAS_CONTENT } from "@/content/areas-content";
import { getBreadcrumbListSchema } from "@/lib/schema";
import { INTEGRATIONS } from "@/config/integrations";

export const metadata = createMetadata({
  title: "Sydney Areas We Serve",
  description:
    "In-home nursing across the Lower North Shore, Hunters Hill and surrounds, Inner West and Eastern Suburbs. NDIS, DVA, aged care.",
  canonical: `${INTEGRATIONS.siteUrl}/areas`,
});

export default function AreasIndexPage() {
  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "Areas We Serve" },
  ];
  const breadcrumbSchema = getBreadcrumbListSchema(
    breadcrumbItems.map((item, i) => ({
      name: item.label,
      item: i === 0 ? INTEGRATIONS.siteUrl + "/" : INTEGRATIONS.siteUrl + "/areas",
    }))
  );

  return (
    <div className="premium-information premium-areas">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <Section size="lg" variant="default" className="information-area-section">
        <Container>
          <Breadcrumbs includeSchema={false} items={breadcrumbItems} className="information-breadcrumbs mb-6" />
          <div className="information-area-intro mx-auto max-w-3xl text-center">
            <Heading level="h1" as="h1" className="text-4xl sm:text-5xl">
              Areas We Serve in Sydney
            </Heading>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              We provide in-home nursing and personal care across the Lower North Shore, Hunters Hill and surrounding areas, the Inner West, and the Eastern Suburbs. Choose your area to see the suburbs we cover.
            </p>
          </div>
          <ul className="information-region-grid mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {AREAS_CONTENT.map((area) => (
              <li key={area.slug}>
                <Link
                  href={`/areas/${area.slug}`}
                  className="information-region-card block rounded-2xl border border-border/80 bg-card p-6 shadow-sm transition hover:border-primary/30 hover:shadow-md"
                >
                  <h2 className="font-[family-name:var(--font-dm-sans)] text-xl font-semibold text-foreground">
                    {area.region}
                  </h2>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {area.suburbs.join(", ")}
                  </p>
                  <span className="mt-3 inline-block text-sm font-medium text-primary hover:underline">
                    In-home nursing in {area.region} →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="information-area-action mt-12 text-center">
            <Link
              href={CTA_LINKS.requestCare.href}
              data-analytics-action="request_care"
              data-analytics-location="areas"
              className="inline-flex h-12 items-center justify-center rounded-xl bg-primary px-8 font-medium text-primary-foreground transition hover:bg-primary/90"
            >
              {CTA_LINKS.requestCare.label}
            </Link>
          </div>
        </Container>
      </Section>
    </div>
  );
}
