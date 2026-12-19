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
import { DVA_PAGE, PRIVATE_NURSING_PAGE } from "../src/content/services";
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
  for (const [pathway, data] of [["dva", DVA_PAGE], ["private-nursing", PRIVATE_NURSING_PAGE]] as const) {
    const html = renderToStaticMarkup(createElement(FormModalProvider, null, createElement(PremiumFundingCare, { pathway })));
    const faq = schemas(html).find((node) => node["@type"] === "FAQPage");
    assert.ok(faq, pathway);
    assert.deepEqual(faq.mainEntity.map((item: { name: string }) => item.name), data.faqs.map((item) => item.question));
    for (const item of data.faqs) {
      assert.ok(html.includes(item.question), item.question);
      assert.doesNotMatch(item.answer, /\$\d|24\u002f7|0401\s*670\s*374|0485\s*014\s*841/);
    }
  }
});

test("homepage keeps extra contextual links to DVA and private nursing", () => {
  assert.match(homeHtml, /href="\/dva"/);
  assert.match(homeHtml, /href="\/private-nursing"/);
  assert.match(homeHtml, /DVA community nursing for eligible veterans/);
  assert.match(homeHtml, /Private nursing and personal care/);
});

test("built sitemap source covers 89 dated URLs", () => {
  const entries = sitemap();
  assert.equal(entries.length, 89);
  assert.equal(entries.filter((entry) => entry.lastModified instanceof Date).length, 89);
});
