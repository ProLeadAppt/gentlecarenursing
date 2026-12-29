import "../../../premium-service-region.css";
import "../../premium-care.css";
import "../../../dva/dva-pages.css";
import { notFound } from "next/navigation";
import { ServiceRegionPageLayout } from "@/components/sections/ServiceRegionPageLayout";
import { DvaAreaPage } from "@/components/sections/DvaAreaPage";
import { createMetadata } from "@/lib/metadata";
import { INTEGRATIONS } from "@/config/integrations";
import {
  getAllServiceRegionParams,
  getServiceRegionPage,
} from "@/content/service-regions";
import {
  DVA_AREA_PAGES,
  isRewrittenDvaArea,
} from "@/content/dva-pages";
import {
  getBreadcrumbListSchema,
  getFaqSchema,
  getServiceRegionSchemas,
} from "@/lib/schema";

type Props = { params: Promise<{ service: string; region: string }> };

export async function generateStaticParams() {
  return getAllServiceRegionParams();
}

export async function generateMetadata({ params }: Props) {
  const { service, region } = await params;
  const page = getServiceRegionPage(service, region);
  if (!page) return {};
  const ogImageUrl = `${INTEGRATIONS.siteUrl}${page.path}/opengraph-image`;
  return createMetadata({
    title: page.metaTitle,
    description: page.metaDescription,
    canonical: `${INTEGRATIONS.siteUrl}${page.path}`,
    openGraph: {
      title: page.metaTitle,
      description: page.metaDescription,
      url: `${INTEGRATIONS.siteUrl}${page.path}`,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: `${page.service.title} in ${page.region.region}, Sydney | Gentle Care Nursing`,
        },
      ],
    },
  });
}

export default async function ServiceRegionPage({ params }: Props) {
  const { service, region } = await params;
  const page = getServiceRegionPage(service, region);
  if (!page) notFound();

  const breadcrumbItems = [
    { name: "Home", item: "/" },
    { name: "Services", item: "/services" },
    { name: page.service.title, item: page.service.parentHref },
    { name: page.region.region, item: page.path },
  ];

  const rewritten =
    service === "dva-community-nursing" && isRewrittenDvaArea(region)
      ? DVA_AREA_PAGES[region]
      : null;
  const faqs = rewritten ? rewritten.faqs : page.faqs;
  const suburbs = rewritten ? rewritten.suburbs : page.region.suburbs;

  const schemas = [
    getBreadcrumbListSchema(breadcrumbItems),
    ...getServiceRegionSchemas({
      serviceName: page.service.title,
      serviceDescription: page.service.schemaDescription.replace(
        /\{region\}/g,
        page.region.region
      ),
      region: page.region.region,
      suburbs,
      path: page.path,
      pageTitle: page.metaTitle,
      pageDescription: page.metaDescription,
    }),
    getFaqSchema([...faqs]),
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }}
      />
      {rewritten && isRewrittenDvaArea(region) ? (
        <DvaAreaPage slug={region} />
      ) : (
        <div className="premium-service-region">
          <ServiceRegionPageLayout data={page} />
        </div>
      )}
    </>
  );
}

// Only the explicitly generated content URLs are valid in this route family.
export const dynamicParams = false;
