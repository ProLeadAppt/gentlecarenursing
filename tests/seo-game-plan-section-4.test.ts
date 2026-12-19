import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { createElement, type ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { FormModalProvider } from "../src/contexts/FormModalContext";
import HomePageContent from "../src/components/sections/HomePageContent";
import { AREAS_CONTENT } from "../src/content/areas-content";
import { COMMUNITY_NURSING_ANSWER, COMMUNITY_NURSING_FAQS, PremiumCommunityNursing } from "../src/components/sections/PremiumCommunityNursing";
import sitemap from "../src/app/sitemap";

const nativeRequire = createRequire(import.meta.url);
nativeRequire.extensions[".css"] = () => undefined;

const render = (node: ReactNode) => renderToStaticMarkup(createElement(FormModalProvider, null, node));
const decode = (value: string) => value.replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
const text = (html: string) => decode(html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "").replace(/<[^>]*>/g, " ")).replace(/\s+/g, " ").trim();
const schemas = (html: string) => [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap((match) => JSON.parse(match[1]));
const linkTexts = (html: string, href: string) => [...html.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/g)]
  .filter(([, attrs]) => attrs.includes(`href="${href}"`))
  .map(([, , body]) => text(body));

const communityHtml = render(createElement(PremiumCommunityNursing));
const homeHtml = renderToStaticMarkup(createElement(HomePageContent));
const communitySource = readFileSync("src/components/sections/PremiumCommunityNursing.tsx", "utf8");
const communityPage = readFileSync("src/app/community-nursing/page.tsx", "utf8");
const ndisPage = readFileSync("src/app/ndis/page.tsx", "utf8");
const privatePage = readFileSync("src/app/private-nursing/page.tsx", "utf8");
const nursingPage = readFileSync("src/app/services/nursing-care/page.tsx", "utf8");

function absoluteTitle(source: string) {
  return source.match(/const title = "([^"]+)";/)?.[1] ?? "";
}
function metaDescription(source: string) {
  const quoted = source.match(/const description =\n?\s*"([^"]+)"/)?.[1];
  if (quoted) return quoted;
  return source.match(/description:\n?\s*"([^"]+)"/)?.[1] ?? "";
}

test("community nursing titles and descriptions stay inside the requested lengths", () => {
  assert.equal(absoluteTitle(communityPage), "Community Nursing Sydney | Nurses at Home | Gentle Care");
  assert.equal(absoluteTitle(communityPage).length, 55);
  assert.equal(metaDescription(communityPage), "Community nursing at home across Sydney for NDIS, DVA and aged care clients. See how care works and how to start.");
  assert.equal(metaDescription(communityPage).length, 113);
  assert.match(communityPage, /title: \{ absolute: title \}/);

  assert.equal(absoluteTitle(privatePage), "Private Nursing Sydney | Nurses at Home | Gentle Care");
  assert.equal(absoluteTitle(privatePage).length, 53);
  assert.ok(absoluteTitle(privatePage).length <= 60);
  assert.equal(metaDescription(privatePage), "Private nurses at home across Sydney for recovery, respite and daily care. Talk to us about costs and availability.");
  assert.equal(metaDescription(privatePage).length, 115);
  assert.match(privatePage, /title: \{ absolute: title \}/);

  assert.equal(absoluteTitle(ndisPage), "NDIS Nursing Services Sydney | In-Home Nursing | Gentle Care");
  assert.equal(absoluteTitle(ndisPage).length, 60);
  assert.equal(metaDescription(ndisPage), "In-home NDIS nursing and support across Sydney. Find out what NDIS funding can cover and how to get started.");
  assert.equal(metaDescription(ndisPage).length, 108);
  assert.match(ndisPage, /title: \{ absolute: title \}/);

  assert.equal(absoluteTitle(nursingPage), "Nursing Care at Home Sydney | Clinical Nursing | Gentle Care");
  assert.equal(absoluteTitle(nursingPage).length, 60);
  assert.match(nursingPage, /title: \{ absolute: title \}/);
});

test("community nursing page answers the query in 40 to 60 words and stays conservative", () => {
  const words = COMMUNITY_NURSING_ANSWER.trim().split(/\s+/);
  assert.ok(words.length >= 40 && words.length <= 60, `word count ${words.length}`);
  assert.equal((communityHtml.match(/<h1\b/g) ?? []).length, 1);
  assert.match(text(communityHtml), /Community Nursing in Sydney/);
  assert.ok(text(communityHtml).includes(COMMUNITY_NURSING_ANSWER));
  assert.ok(text(communityHtml).indexOf(COMMUNITY_NURSING_ANSWER) < text(communityHtml).indexOf("Three funding paths"));
  for (const banned of [/\u2014/, /\u2013/, /24\/7/, /0401\s*670\s*374/, /guarantee/i, /testimonial/i]) {
    assert.doesNotMatch(communitySource, banned);
    assert.doesNotMatch(ndisPage, banned);
    assert.doesNotMatch(nursingPage, banned);
  }
  assert.match(ndisPage, /We cannot approve a plan or promise that nursing will be funded/);
  assert.match(ndisPage, /registered NDIS provider/);
  assert.match(ndisPage, /NDIS nursing services in Sydney/);
  assert.match(ndisPage, /Can NDIS funding cover nursing at home\?/);
});

test("community nursing schema, funding paths, regions and visible questions are present", () => {
  const nodes = schemas(communityHtml);
  const service = nodes.find((node) => node["@type"] === "Service");
  const faq = nodes.find((node) => node["@type"] === "FAQPage");
  assert.ok(service);
  assert.equal(service.provider["@id"], "https://gentlecarenursing.com.au/#organization");
  assert.equal(service.url, "https://gentlecarenursing.com.au/community-nursing");
  for (const name of ["Sydney", "Inner West", "Sydney CBD & East", "North Shore", "Western Sydney", "South Sydney", "Northern Beaches"]) {
    assert.ok(service.areaServed.some((area: { name: string }) => area.name === name), name);
  }
  assert.deepEqual(faq.mainEntity.map((item: { name: string }) => item.name), COMMUNITY_NURSING_FAQS.map((item) => item.question));
  assert.deepEqual(faq.mainEntity.map((item: { acceptedAnswer: { text: string } }) => item.acceptedAnswer.text), COMMUNITY_NURSING_FAQS.map((item) => item.answer));
  for (const item of COMMUNITY_NURSING_FAQS) {
    assert.ok(text(communityHtml).includes(item.question));
    assert.ok(text(communityHtml).includes(item.answer));
  }
  for (const href of ["/ndis", "/dva", "/aged-care"]) assert.ok(communityHtml.includes(`href="${href}"`), href);
  assert.deepEqual(AREAS_CONTENT.map((area) => area.slug), ["inner-west", "sydney-cbd-east", "north-shore", "western-sydney", "south-sydney", "northern-beaches"]);
  for (const area of AREAS_CONTENT) assert.ok(communityHtml.includes(`href="/areas/${area.slug}"`), area.slug);
  const urls = sitemap().map((entry) => new URL(entry.url).pathname);
  assert.ok(urls.includes("/community-nursing"));
});

test("home, nursing care, regional pages and Strathfield link the new pathways", async () => {
  assert.deepEqual(linkTexts(homeHtml, "/community-nursing"), ["Community nursing in Sydney"]);
  assert.deepEqual(linkTexts(homeHtml, "/suburbs/strathfield"), ["Community nursing in Strathfield"]);
  assert.deepEqual(linkTexts(homeHtml, "/ndis"), ["Explore NDIS nursing and support"]);
  assert.deepEqual(linkTexts(homeHtml, "/private-nursing"), ["Private nursing and personal care", "Explore private nursing at home"]);
  assert.match(nursingPage, /href="\/private-nursing"/);
  assert.match(nursingPage, /href="\/community-nursing"/);
  assert.match(nursingPage, /Private nursing at home/);
  assert.match(nursingPage, /Community nursing in Sydney/);

  const areaRoute = nativeRequire("../src/app/areas/[region]/page.tsx") as {
    default: (props: { params: Promise<{ region: string }> }) => Promise<ReactNode>;
  };
  for (const area of AREAS_CONTENT) {
    const html = render(await areaRoute.default({ params: Promise.resolve({ region: area.slug }) }));
    for (const href of ["/community-nursing", "/ndis", "/dva", "/private-nursing"]) {
      assert.ok(linkTexts(html, href).length > 0, `${area.slug} ${href}`);
    }
  }

  const suburbRoute = nativeRequire("../src/app/suburbs/[suburb]/page.tsx") as {
    default: (props: { params: Promise<{ suburb: string }> }) => Promise<ReactNode>;
  };
  const strathfield = render(await suburbRoute.default({ params: Promise.resolve({ suburb: "strathfield" }) }));
  assert.deepEqual(linkTexts(strathfield, "/community-nursing"), ["Community nursing in Strathfield"]);
  const concord = render(await suburbRoute.default({ params: Promise.resolve({ suburb: "concord" }) }));
  assert.deepEqual(linkTexts(concord, "/community-nursing"), []);
});
