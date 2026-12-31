import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { FormModalProvider } from "../src/contexts/FormModalContext";
import { getAllBlogPosts, getBlogDateModified, getRelatedPosts } from "../src/content/blog";
import { getArticleSchema } from "../src/lib/schema";
import { AREAS_SERVED } from "../src/content/areas-served";
import { OUT_OF_AREA_REDIRECTS } from "../src/content/out-of-area-redirects";
import { AREA_LINK_PHRASES } from "../src/content/areas-served";
import { existsSync, readFileSync } from "node:fs";

const nativeRequire = createRequire(import.meta.url);
nativeRequire.extensions[".css"] = () => undefined;

const render = (child: React.ReactNode) =>
  renderToStaticMarkup(createElement(FormModalProvider, null, child));

const MAIN_DATE_MODIFIED: Record<string, string> = {
  "choosing-the-right-home-care-provider": "2026-12-14",
  "understanding-ndis-in-home-nursing": "2026-12-14",
  "supporting-a-loved-one-after-hospital": "2026-12-14",
  "what-families-should-know-about-aged-care": "2026-12-14",
  "tips-for-family-carers-avoiding-burnout": "2026-12-14",
};

test("blog JSON-LD dateModified falls back to publishedAt and does not move backwards from main", () => {
  for (const post of getAllBlogPosts()) {
    const schema = getArticleSchema({
      ...post,
      updatedAt: getBlogDateModified(post),
      url: `https://gentlecarenursing.com.au/blog/${post.slug}`,
    });
    assert.equal(schema.datePublished, post.publishedAt);
    assert.equal(schema.dateModified, post.updatedAt ?? post.publishedAt);
    assert.ok(schema.dateModified >= schema.datePublished);
    const mainDate = MAIN_DATE_MODIFIED[post.slug];
    if (mainDate) assert.ok(schema.dateModified >= mainDate, `${post.slug} ${schema.dateModified} < ${mainDate}`);
  }
});

test("area pages already link each area NDIS and personal care URL", async () => {
  const areaRoute = nativeRequire("../src/app/areas/[region]/page.tsx");
  for (const area of AREAS_SERVED) {
    const html = render(await areaRoute.default({ params: Promise.resolve({ region: area.slug }) }));
    assert.ok(html.includes(`href="/services/ndis-services/${area.slug}"`), area.slug);
    assert.ok(html.includes(`href="/services/personal-care-daily-living/${area.slug}"`), area.slug);
  }
});

test("Tessa linking plan reaches the eight NDIS and personal care area pages", async () => {
  const redirected = new Set<string>(OUT_OF_AREA_REDIRECTS);
  const ndis = nativeRequire("../src/app/ndis/page.tsx");
  const personal = nativeRequire("../src/app/services/personal-care/page.tsx");
  const daily = nativeRequire("../src/app/services/assistance-with-daily-living/page.tsx");
  const regionRoute = nativeRequire("../src/app/services/[service]/[region]/page.tsx");
  const blogRoute = nativeRequire("../src/app/blog/[slug]/page.tsx");

  const ndisHtml = render(ndis.default());
  const personalHtml = render(personal.default());
  const dailyHtml = render(daily.default());
  const ndisBlog = render(await blogRoute.default({ params: Promise.resolve({ slug: "understanding-ndis-in-home-nursing" }) }));

  assert.match(ndisHtml, /NDIS support by area/);
  assert.match(personalHtml, /Personal care by area/);
  assert.match(dailyHtml, /Personal care by area/);

  for (const area of AREAS_SERVED) {
    const phrase = AREA_LINK_PHRASES[area.slug];
    const ndisPath = `/services/ndis-services/${area.slug}`;
    const personalPath = `/services/personal-care-daily-living/${area.slug}`;
    assert.equal(redirected.has(ndisPath), false);
    assert.equal(redirected.has(personalPath), false);
    assert.ok(ndisHtml.includes(`href="${ndisPath}"`) && ndisHtml.includes(`NDIS nursing in ${phrase}`), ndisPath);
    assert.ok(personalHtml.includes(`href="${personalPath}"`) && personalHtml.includes(`Personal care in ${phrase}`), personalPath);
    assert.ok(dailyHtml.includes(`href="${personalPath}"`) && dailyHtml.includes(`Personal care in ${phrase}`), personalPath);
    assert.ok(ndisBlog.includes(`href="${ndisPath}"`) && ndisBlog.includes(`NDIS nursing in ${phrase}`), ndisPath);

    const nursingHtml = render(await regionRoute.default({ params: Promise.resolve({ service: "in-home-nursing-care", region: area.slug }) }));
    const complexHtml = render(await regionRoute.default({ params: Promise.resolve({ service: "complex-care-support", region: area.slug }) }));
    assert.ok(nursingHtml.includes(`href="${ndisPath}"`) && nursingHtml.includes(`NDIS in-home nursing in ${phrase}`), ndisPath);
    assert.ok(complexHtml.includes(`href="${personalPath}"`) && complexHtml.includes(`Personal care and daily living in ${phrase}`), personalPath);
  }
});

test("family carer burnout article is linked from the hospital guide related reading", async () => {
  const hospital = getRelatedPosts("supporting-a-loved-one-after-hospital");
  assert.ok(hospital.some((post) => post.slug === "tips-for-family-carers-avoiding-burnout"));

  const blogRoute = nativeRequire("../src/app/blog/[slug]/page.tsx");
  const hospitalHtml = render(await blogRoute.default({ params: Promise.resolve({ slug: "supporting-a-loved-one-after-hospital" }) }));
  assert.ok(hospitalHtml.includes('href="/blog/tips-for-family-carers-avoiding-burnout"'));
  assert.ok(hospitalHtml.includes("tips for family carers to avoid burnout"));
});

test("North Strathfield title and meta match the approved copy", async () => {
  const route = nativeRequire("../src/app/suburbs/[suburb]/page.tsx");
  const metadata = await route.generateMetadata({ params: Promise.resolve({ suburb: "north-strathfield" }) });
  assert.deepEqual(metadata.title, { absolute: "In-Home Nursing North Strathfield | Gentle Care" });
  assert.equal(
    metadata.description,
    "In-home nursing and personal care in North Strathfield (2137, City of Canada Bay). Ask about NDIS, DVA, aged care or private support. Call 1300 004 267.",
  );
  assert.equal("In-Home Nursing North Strathfield | Gentle Care".length, 47);
  assert.equal(
    "In-home nursing and personal care in North Strathfield (2137, City of Canada Bay). Ask about NDIS, DVA, aged care or private support. Call 1300 004 267.".length,
    152,
  );
});

test("repo config does not block Netlify Next.js skew protection", () => {
  const netlify = readFileSync("netlify.toml", "utf8");
  const nextConfig = readFileSync("next.config.ts", "utf8");
  assert.equal(existsSync("middleware.ts"), false);
  assert.equal(existsSync("src/middleware.ts"), false);
  assert.equal(existsSync("proxy.ts"), false);
  assert.doesNotMatch(netlify, /NETLIFY_NEXT_PLUGIN_SKIP/);
  assert.match(netlify, /NETLIFY_NEXT_SKEW_PROTECTION\s*=\s*"true"/);
  assert.doesNotMatch(netlify, /NETLIFY_NEXT_SKEW_PROTECTION\s*=\s*"?(false|0)"?/);
  assert.doesNotMatch(netlify, /from = "\/_next\/static/);
  assert.doesNotMatch(nextConfig, /deploymentId/);
  assert.match(netlify, /package = "@netlify\/plugin-nextjs"/);
});
