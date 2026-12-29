import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { createRequire } from "node:module";
import HomePageContent from "../src/components/sections/HomePageContent";
import { PremiumFundingCare } from "../src/components/sections/PremiumFundingCare";
import { FormModalProvider } from "../src/contexts/FormModalContext";
import { HOMEPAGE_FAQS } from "../src/content/homepage";
import { PRIVATE_NURSING_PAGE } from "../src/content/services";
import { DvaHubPage } from "../src/components/sections/DvaHubPage";
import { DVA_HUB_FAQS } from "../src/content/dva-pages";
import { getFaqSchema, getLocalBusinessSchema } from "../src/lib/schema";
import sitemap from "../src/app/sitemap";

const nativeRequire = createRequire(import.meta.url);
nativeRequire.extensions[".css"] = () => undefined;

const BANNED = new RegExp(["24\\/7", "round-the-clock", "0401\\s*670\\s*374", "0485\\s*014\\s*841", "g\\.page", "\\u2014", "\\u2013"].join("|"));
const decode = (value: string) => value.replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, "&");
const homeHtml = decode(renderToStaticMarkup(createElement(HomePageContent)));
const homePage = readFileSync("src/app/page.tsx", "utf8");
const changedFiles = [
  "src/lib/schema.ts",
  "src/lib/sitemap-dates.ts",
  "src/app/sitemap.ts",
  "src/app/page.tsx",
  "src/content/homepage.ts",
  "src/components/sections/HomePageContent.tsx",
  "src/app/homepage.css",
];

function schemas(html: string) {
  return [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap((match) => JSON.parse(match[1]));
}

test("changed files stay free of banned phones, hours claims, review short links and dashes", () => {
  for (const path of changedFiles) {
    assert.doesNotMatch(readFileSync(path, "utf8"), BANNED, path);
  }
  assert.doesNotMatch(JSON.stringify(getLocalBusinessSchema()), BANNED);
  assert.doesNotMatch(JSON.stringify(getFaqSchema([...HOMEPAGE_FAQS])), BANNED);
});

test("homepage FAQ schema matches the visible AHPRA-safe questions", () => {
  assert.match(homePage, /getFaqSchema/);
  const faq = getFaqSchema([...HOMEPAGE_FAQS], { dateModified: "2026-12-19" });
  assert.equal(faq["@type"], "FAQPage");
  assert.deepEqual(faq.mainEntity.map((item) => item.name), HOMEPAGE_FAQS.map((item) => item.question));
  for (const item of HOMEPAGE_FAQS) {
    assert.ok(homeHtml.includes(item.question), item.question);
    assert.ok(homeHtml.includes(item.answer), item.answer);
    assert.doesNotMatch(`${item.question} ${item.answer}`, /\$\d|24\u002f7|best|leading|guarantee|award|testimonial/i);
  }
});

test("DVA and private nursing pages already publish matching FAQPage schema", () => {
  const dvaHtml = renderToStaticMarkup(createElement(FormModalProvider, null, createElement(DvaHubPage)));
  const dvaFaq = schemas(dvaHtml).find((node) => node["@type"] === "FAQPage");
  assert.ok(dvaFaq);
  assert.deepEqual(dvaFaq.mainEntity.map((item: { name: string }) => item.name), DVA_HUB_FAQS.map((item) => item.question));
  for (const item of DVA_HUB_FAQS) {
    assert.ok(dvaHtml.includes(item.question), item.question);
    assert.doesNotMatch(item.answer, /\$\d|24\u002f7|0401\s*670\s*374|0485\s*014\s*841/);
  }
  const html = renderToStaticMarkup(createElement(FormModalProvider, null, createElement(PremiumFundingCare, { pathway: "private-nursing" })));
  const faq = schemas(html).find((node) => node["@type"] === "FAQPage");
  assert.ok(faq);
  assert.deepEqual(faq.mainEntity.map((item: { name: string }) => item.name), PRIVATE_NURSING_PAGE.faqs.map((item) => item.question));
  for (const item of PRIVATE_NURSING_PAGE.faqs) {
    assert.ok(html.includes(item.question), item.question);
    assert.doesNotMatch(item.answer, /\$\d|24\u002f7|0401\s*670\s*374|0485\s*014\s*841/);
  }
});

test("homepage keeps extra contextual links to DVA and private nursing", () => {
  assert.match(homeHtml, /href="\/dva"/);
  assert.match(homeHtml, /href="\/private-nursing"/);
  assert.match(homeHtml, /Explore DVA community nursing/);
  assert.match(homeHtml, /Explore private nursing at home/);
});

test("built sitemap source covers 72 dated URLs", () => {
  const entries = sitemap();
  assert.equal(entries.length, 72);
  assert.equal(entries.filter((entry) => entry.lastModified instanceof Date).length, 72);
});
