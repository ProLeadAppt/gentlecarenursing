import Link from "next/link";
import { getSiblingServiceRegionPages } from "@/content/service-regions";

type Variant = "region" | "dva";

interface Props {
  serviceSlug: string;
  regionSlug: string;
  regionName: string;
  variant?: Variant;
}

export function AreaSiblingServices({
  serviceSlug,
  regionSlug,
  regionName,
  variant = "region",
}: Props) {
  const siblings = getSiblingServiceRegionPages(serviceSlug, regionSlug);
  if (siblings.length === 0) return null;

  const headingId = `other-services-${regionSlug}-${serviceSlug}`;

  if (variant === "dva") {
    return (
      <section className="care-section" aria-labelledby={headingId}>
        <div className="care-wrap">
          <h2 id={headingId}>Other services in this area</h2>
          <p className="dva-copy">
            These pages cover the other in-home services available in {regionName}.
          </p>
          <ul className="dva-links">
            {siblings.map((page) => (
              <li key={page.path}>
                <Link className="care-text-link" href={page.path}>
                  {page.service.shortTitle} in {regionName}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    );
  }

  return (
    <section className="region-related border-t border-border/40 bg-white py-16" aria-labelledby={headingId}>
      <div className="mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8">
        <h2 id={headingId} className="text-3xl font-bold font-[family-name:var(--font-serif)]">
          Other services in this area
        </h2>
        <p className="mt-4 text-muted-foreground font-medium">
          These pages cover the other in-home services available in {regionName}.
        </p>
        <ul className="region-related-links mt-8">
          {siblings.map((page) => (
            <li key={page.path}>
              <Link
                href={page.path}
                className="group inline-flex w-full items-center gap-3 rounded-2xl border border-border/60 bg-white px-8 py-4 text-base font-bold text-foreground shadow-sm"
              >
                {page.service.shortTitle} in {regionName}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
