import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { createElement, type ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { FormModalProvider } from "../src/contexts/FormModalContext";
import { DvaHubPage } from "../src/components/sections/DvaHubPage";
import {
  DVA_AREA_PAGES,
  DVA_ELIGIBILITY_ROWS,
  DVA_HUB_DESCRIPTION,
  DVA_HUB_FAQS,
  DVA_HUB_H1,
  DVA_HUB_TITLE,
  DVA_UPDATED,
  DVA_UPDATED_LABEL,
  EASTERN_EXTRA_FAQS,
  HUNTERS_HILL_SUBURBS,
  INNER_WEST_SUBURBS,
  LOWER_NORTH_SHORE_SUBURBS,
} from "../src/content/dva-pages";
import { getServiceRegionPage } from "../src/content/service-regions";
import sitemap from "../src/app/sitemap";
import HomePageContent from "../src/components/sections/HomePageContent";

const nativeRequire = createRequire(import.meta.url);
nativeRequire.extensions[".css"] = () => undefined;

const BANNED = [/24\/7/i, /24 hour/i, /round-the-clock/i, /0401\s*670\s*374/, /0485\s*014\s*841/, /\bbest\b/i, /\bleading\b/i, /\bguarantee\b/i, /testimonial/i, /\baward\b/i];
const render = (child: ReactNode) => renderToStaticMarkup(createElement(FormModalProvider, null, child));
const decode = (value: string) => value.replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, "&");
const schemas = (html: string) => [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap((match) => JSON.parse(match[1]));
const route = nativeRequire("../src/app/services/[service]/[region]/page.tsx") as {
  default: (props: { params: Promise<{ service: string; region: string }> }) => Promise<ReactNode>;
  generateMetadata: (props: { params: Promise<{ service: string; region: string }> }) => Promise<{ title?: string; description?: string }>;
};
const areaRoute = nativeRequire("../src/app/areas/[region]/page.tsx") as {
  default: (props: { params: Promise<{ region: string }> }) => Promise<ReactNode>;
};
const referralRoute = nativeRequire("../src/app/referral/page.tsx") as { default: () => ReactNode };

const hubHtml = decode(render(createElement(DvaHubPage)));
const homeHtml = decode(renderToStaticMarkup(createElement(HomePageContent)));

test("DVA hub keeps the title, publishes the new H1 and meta, and matches FAQ schema", () => {
  assert.equal(DVA_HUB_TITLE, "DVA Community Nursing Sydney");
  assert.ok(`${DVA_HUB_TITLE} | Gentle Care Nursing Services`.length <= 60);
  assert.equal(`${DVA_HUB_TITLE} | Gentle Care Nursing Services`.length, 59);
  assert.ok(DVA_HUB_DESCRIPTION.length < 155, String(DVA_HUB_DESCRIPTION.length));
  assert.match(readFileSync("src/app/dva/page.tsx", "utf8"), /title: DVA_HUB_TITLE/);
  assert.equal((hubHtml.match(/<h1\b/g) ?? []).length, 1);
  assert.ok(hubHtml.includes(DVA_HUB_H1));
  assert.match(hubHtml, new RegExp(`Last updated <time[^>]*date[Tt]ime="${DVA_UPDATED}"[^>]*>${DVA_UPDATED_LABEL}</time>`));
  assert.equal(DVA_UPDATED_LABEL, "29 December 2026");
  assert.doesNotMatch(hubHtml, /Last updated 2026-12-29/);
  assert.match(hubHtml, /dva-eligibility-table/);
  assert.match(hubHtml, /dva-eligibility-cards/);
  for (const row of DVA_ELIGIBILITY_ROWS) {
    assert.ok(hubHtml.includes(row.card), row.card);
    assert.ok(hubHtml.includes(row.dvaName), row.dvaName);
    assert.ok(hubHtml.includes(row.whatDvaSays), row.whatDvaSays);
  }
  const faq = schemas(hubHtml).find((node) => node["@type"] === "FAQPage");
  assert.deepEqual(faq.mainEntity.map((item: { name: string }) => item.name), DVA_HUB_FAQS.map((item) => item.question));
  for (const item of DVA_HUB_FAQS) {
    assert.ok(hubHtml.includes(item.question), item.question);
    assert.ok(hubHtml.includes(item.answer), item.answer);
  }
  const service = schemas(hubHtml).find((node) => node["@type"] === "Service");
  assert.equal(service.name, "DVA Community Nursing");
  assert.deepEqual(service.areaServed.map((place: { name: string }) => place.name), [
    "Lower North Shore",
    "Hunters Hill and surrounding areas",
    "Inner West",
    "Eastern Suburbs",
  ]);
  for (const href of [
    "/services/dva-community-nursing/north-shore",
    "/services/dva-community-nursing/hunters-hill-and-surrounds",
    "/services/dva-community-nursing/inner-west",
    "/services/dva-community-nursing/sydney-cbd-east",
  ]) {
    assert.ok(hubHtml.includes(`href="${href}"`), href);
  }
});

test("rewritten DVA area pages use the approved copy, suburbs and FAQ schema", async () => {
  const cases = [
    ["north-shore", DVA_AREA_PAGES["north-shore"], LOWER_NORTH_SHORE_SUBURBS],
    ["hunters-hill-and-surrounds", DVA_AREA_PAGES["hunters-hill-and-surrounds"], HUNTERS_HILL_SUBURBS],
    ["inner-west", DVA_AREA_PAGES["inner-west"], INNER_WEST_SUBURBS],
  ] as const;
  for (const [slug, page, suburbs] of cases) {
    const html = decode(render(await route.default({ params: Promise.resolve({ service: "dva-community-nursing", region: slug }) })));
    const metadata = await route.generateMetadata({ params: Promise.resolve({ service: "dva-community-nursing", region: slug }) });
    assert.equal((html.match(/<h1\b/g) ?? []).length, 1);
    assert.ok(html.includes(page.h1), slug);
    assert.equal(metadata.description, page.metaDescription);
    assert.ok(page.metaDescription.length < 155, `${slug} ${page.metaDescription.length}`);
    for (const suburb of suburbs) assert.ok(html.includes(suburb), `${slug} ${suburb}`);
    assert.equal(html.includes("Concord West"), false, slug);
    const faq = schemas(html).find((node) => node["@type"] === "FAQPage");
    assert.deepEqual(faq.mainEntity.map((item: { name: string }) => item.name), page.faqs.map((item) => item.question));
    const service = schemas(html).find((node) => node["@type"] === "Service");
    for (const suburb of suburbs) {
      assert.ok(service.areaServed.some((place: { name: string }) => place.name === `${suburb}, NSW`), `${slug} ${suburb}`);
    }
    assert.ok(html.includes('href="/dva"'), slug);
  }
  assert.equal(getServiceRegionPage("dva-community-nursing", "hunters-hill-and-surrounds")?.h1, "DVA Community Nursing in Hunters Hill and Surrounding Areas");
});

test("Eastern Suburbs DVA page keeps title, H1 and existing FAQs, and only adds the approved extras", async () => {
  const page = getServiceRegionPage("dva-community-nursing", "sydney-cbd-east");
  assert.equal(page?.metaTitle, "DVA Eastern Suburbs");
  assert.equal(page?.h1, "DVA Community Nursing Across Eastern Suburbs Sydney");
  const html = decode(render(await route.default({ params: Promise.resolve({ service: "dva-community-nursing", region: "sydney-cbd-east" }) })));
  assert.ok(html.includes("Who may be eligible, and how to get a referral:"));
  assert.ok(html.includes("who may be eligible and how to get a DVA referral"));
  for (const faq of EASTERN_EXTRA_FAQS) {
    assert.ok(html.includes(faq.question), faq.question);
    assert.ok(page?.faqs.some((item) => item.question === faq.question));
  }
  const faq = schemas(html).find((node) => node["@type"] === "FAQPage");
  assert.deepEqual(faq.mainEntity.map((item: { name: string }) => item.name), page?.faqs.map((item) => item.question));
  assert.ok(html.includes("Randwick"));
  assert.ok(html.includes("Bondi"));
  assert.ok(html.includes("Sydney CBD"));
  assert.ok(html.includes("Surry Hills"));
});

test("Hunters Hill and Inner West DVA pages are linked from /dva, matching /areas pages and /referral, and stay in the sitemap", async () => {
  const urls = new Set(sitemap().map((entry) => new URL(entry.url).pathname));
  for (const path of ["/dva", "/services/dva-community-nursing/hunters-hill-and-surrounds", "/services/dva-community-nursing/inner-west"]) {
    assert.ok(urls.has(path), path);
    const entry = sitemap().find((item) => new URL(item.url).pathname === path);
    assert.equal(entry?.lastModified instanceof Date ? entry.lastModified.toISOString().slice(0, 10) : "", "2026-12-29");
  }
  const huntersArea = decode(render(await areaRoute.default({ params: Promise.resolve({ region: "hunters-hill-and-surrounds" }) })));
  const innerArea = decode(render(await areaRoute.default({ params: Promise.resolve({ region: "inner-west" }) })));
  const referral = decode(render(createElement(referralRoute.default)));
  assert.ok(huntersArea.includes('href="/services/dva-community-nursing/hunters-hill-and-surrounds"'));
  assert.ok(innerArea.includes('href="/services/dva-community-nursing/inner-west"'));
  assert.ok(referral.includes('href="/services/dva-community-nursing/hunters-hill-and-surrounds"'));
  assert.ok(referral.includes('href="/services/dva-community-nursing/inner-west"'));
  assert.equal(homeHtml.includes("/services/dva-community-nursing/hunters-hill-and-surrounds"), false);
  assert.equal(homeHtml.includes("/services/dva-community-nursing/inner-west"), false);
});

test("changed DVA copy stays free of banned phones, claims and dashes", () => {
  const files = [
    "src/content/dva-pages.ts",
    "src/components/sections/DvaHubPage.tsx",
    "src/components/sections/DvaAreaPage.tsx",
    "src/app/dva/page.tsx",
  ];
  for (const path of files) {
    const source = readFileSync(path, "utf8");
    for (const pattern of BANNED) assert.doesNotMatch(source, pattern, `${path} ${pattern}`);
    assert.doesNotMatch(source, /—|–/, path);
  }
});
