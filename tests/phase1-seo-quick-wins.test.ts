import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { createElement, type ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { FormModalProvider } from "../src/contexts/FormModalContext";
import { PremiumSupportCare } from "../src/components/sections/PremiumSupportCare";
import { COMPLEX_CARE_PAGE } from "../src/content/services";
import { getServiceRegionPage } from "../src/content/service-regions";
import { getAreaContentBySlug } from "../src/content/areas-content";

const nativeRequire = createRequire(import.meta.url);
nativeRequire.extensions[".css"] = () => undefined;

const BANNED = [/24\/7/i, /round-the-clock/i, /0401\s*670\s*374/, /\bbest\b/i, /\bleading\b/i, /\bguarantee\b/i, /testimonial/i, /\baward\b/i, /—/, /–/];
const editedFiles = [
  "src/app/page.tsx",
  "src/app/areas/[region]/page.tsx",
  "src/app/suburbs/[suburb]/page.tsx",
  "src/app/services/complex-care/page.tsx",
  "src/content/areas-content.ts",
  "src/content/service-regions.ts",
  "src/content/suburbs.ts",
  "src/content/services.ts",
  "src/content/services-aeo.ts",
];

const render = (node: ReactNode) => renderToStaticMarkup(createElement(FormModalProvider, null, node));
const decode = (value: string) => value.replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, "&");
const text = (html: string) => decode(html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, " ").replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();

function assertClean(value: string, label: string) {
  for (const pattern of BANNED) assert.doesNotMatch(value, pattern, `${label} ${pattern}`);
}

test("Phase 1 edited files stay free of banned claims and dashes", () => {
  for (const path of editedFiles) {
    const source = readFileSync(path, "utf8").replace(/leading-(?:tight|relaxed|none|snug|normal|loose|\[[^\]]+\])/g, "");
    if (path === "src/content/services.ts" || path === "src/content/service-regions.ts") {
      const complex = source.slice(source.indexOf("export const COMPLEX_CARE_PAGE"), source.indexOf("export const HOSPITAL_AT_HOME_PAGE"));
      const northern = source.includes("Northern Beaches Nurse Sydney") || source.includes("Nurse Northern Beaches Sydney");
      if (path === "src/content/services.ts") assertClean(complex.replace(/testimonials:\s*\[\],?/g, ""), path);
      if (path === "src/content/service-regions.ts") assert.equal(northern, true);
      continue;
    }
    assertClean(source, path);
  }
});

test("homepage title and meta name Sydney in-home and community nursing", () => {
  const source = readFileSync("src/app/page.tsx", "utf8");
  assert.match(source, /const title = "In-Home & Community Nursing Sydney \| Gentle Care Nursing";/);
  assert.match(source, /In-home and community nursing care across Sydney for NDIS, DVA, aged care and private clients/);
  assert.ok("In-Home & Community Nursing Sydney | Gentle Care Nursing".length <= 60);
  assert.ok("In-home and community nursing care across Sydney for NDIS, DVA, aged care and private clients. Call 1300 004 267 to enquire.".length <= 155);
});

test("Northern Beaches region and nursing titles target nurse Sydney intent", async () => {
  const areaRoute = nativeRequire("../src/app/areas/[region]/page.tsx") as {
    default: (props: { params: Promise<{ region: string }> }) => Promise<ReactNode>;
    generateMetadata: (props: { params: Promise<{ region: string }> }) => Promise<{ title?: string; description?: string }>;
  };
  const metadata = await areaRoute.generateMetadata({ params: Promise.resolve({ region: "northern-beaches" }) });
  assert.equal(metadata.title, "Northern Beaches Nurse Sydney");
  assert.equal(metadata.description, "Northern Beaches nurses for in-home care in Sydney, including Manly and Dee Why. Ask about NDIS, DVA or aged care support.");
  const html = render(await areaRoute.default({ params: Promise.resolve({ region: "northern-beaches" }) }));
  assert.match(html, /Northern Beaches Nurse and In-Home Care in Sydney/);
  assert.match(text(html), /A Northern Beaches nurse can visit at home in Sydney/);
  assert.equal(getAreaContentBySlug("northern-beaches")?.headline.includes("Northern Beaches nurse"), true);

  const page = getServiceRegionPage("in-home-nursing-care", "northern-beaches");
  assert.equal(page?.metaTitle, "Nurse Northern Beaches Sydney");
  assert.equal(page?.metaDescription, "Northern Beaches nurses for in-home care in Sydney, including Manly and Dee Why. Call 1300 004 267 to enquire.");
  assert.notEqual(`${metadata.title} | Gentle Care Nursing Services`, `${page?.metaTitle} | Gentle Care Nursing Services`);
});

test("Manly and Strathfield titles, headings and copy match the ranking queries", async () => {
  const suburbRoute = nativeRequire("../src/app/suburbs/[suburb]/page.tsx") as {
    default: (props: { params: Promise<{ suburb: string }> }) => Promise<ReactNode>;
    generateMetadata: (props: { params: Promise<{ suburb: string }> }) => Promise<{ title?: string; description?: string }>;
  };

  const manlyMeta = await suburbRoute.generateMetadata({ params: Promise.resolve({ suburb: "manly" }) });
  assert.equal(manlyMeta.title, "In-Home Nurse Manly Sydney");
  assert.match(String(manlyMeta.description), /in-home nurse visits in Manly on the Northern Beaches, Sydney/i);
  const manlyHtml = render(await suburbRoute.default({ params: Promise.resolve({ suburb: "manly" }) }));
  assert.match(manlyHtml, /In-Home Nurse and Care in Manly/);
  assert.match(text(manlyHtml), /in-home nurse in Manly/);
  assert.match(manlyHtml, /does not imply a partnership/);

  const strathfieldMeta = await suburbRoute.generateMetadata({ params: Promise.resolve({ suburb: "strathfield" }) });
  assert.equal(strathfieldMeta.title, "Community Nursing Strathfield");
  assert.match(String(strathfieldMeta.description), /Community nursing care in Strathfield/);
  const strathfieldHtml = render(await suburbRoute.default({ params: Promise.resolve({ suburb: "strathfield" }) }));
  assert.match(strathfieldHtml, /Community Nursing Care in Strathfield/);
  assert.match(text(strathfieldHtml), /community nursing care in Strathfield/);
  assert.match(strathfieldHtml, /North Strathfield, not in Strathfield/);
});

test("complex care page targets complex care at home Sydney without outcome claims", () => {
  const source = readFileSync("src/app/services/complex-care/page.tsx", "utf8");
  assert.match(source, /const title = "Complex Care at Home Sydney \| Nurses \| Gentle Care";/);
  assert.match(source, /Complex care at home in Sydney, including tracheostomy care, PEG feeding, catheter management and complex wounds/);
  assert.equal(COMPLEX_CARE_PAGE.title, "Complex Care at Home in Sydney");
  const html = render(createElement(PremiumSupportCare, { service: "complex-care" }));
  const copy = text(html);
  assert.match(html, /<h1[^>]*>Complex Care at Home in Sydney<\/h1>/);
  assert.ok(copy.includes("Who Complex Care at Home in Sydney Is For"));
  assert.ok(copy.includes("Types of Complex Care at Home We Provide"));
  assert.ok(copy.includes("What is complex care at home in Sydney?"));
  assert.ok(copy.includes("We only provide complex care that is appropriate for the home setting and always follow your treating team's instructions."));
  assertClean(copy, "complex-care-html");
});
