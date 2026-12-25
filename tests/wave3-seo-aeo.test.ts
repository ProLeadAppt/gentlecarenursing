import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { PremiumServicesHub } from "../src/components/sections/PremiumServicesHub";
import { PremiumNursingCare } from "../src/components/sections/PremiumNursingCare";
import { PremiumSupportCare } from "../src/components/sections/PremiumSupportCare";
import { FormModalProvider } from "../src/contexts/FormModalContext";
import {
  SERVICE_ANSWER_FAQS,
  SERVICE_OVERVIEWS,
  SERVICES_HUB_FAQS,
  SERVICES_HUB_LEAD,
  SERVICES_HUB_OVERVIEW,
  mergeServiceFaqs,
} from "../src/content/services-aeo";
import {
  NURSING_CARE_PAGE,
  PERSONAL_CARE_PAGE,
  POST_HOSPITAL_PAGE,
  DAILY_LIVING_PAGE,
  COMMUNITY_PARTICIPATION_PAGE,
  COMPLEX_CARE_PAGE,
  HOSPITAL_AT_HOME_PAGE,
  OVERNIGHT_SUPPORT_PAGE,
  PALLIATIVE_CARE_PAGE,
} from "../src/content/services";
import { SITE } from "../src/lib/constants";

const BANNED = [/24\/7/i, /round-the-clock/i, /0401\s*670\s*374/, /0485\s*014\s*841/, /\bbest\b/i, /\bleading\b/i, /\bguarantee\b/i, /testimonial/i, /\baward\b/i, /—/, /–/, /\$\d/];
const editedFiles = [
  "src/app/services/premium-care.css",
  "src/components/sections/PremiumNursingCare.tsx",
  "src/components/sections/PremiumServicesHub.tsx",
  "src/components/sections/PremiumSupportCare.tsx",
  "src/components/sections/ServiceOverviewTable.tsx",
  "src/content/services-aeo.ts",
  "src/content/nursing-answers.ts",
  "src/content/condition-care-links.ts",
  "src/components/sections/NursingAnswerBlock.tsx",
  "src/components/sections/ConditionCareLinks.tsx",
];
const decode = (value: string) => value.replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, "&");
const render = (child: React.ReactNode) => renderToStaticMarkup(createElement(FormModalProvider, null, child));
const schemas = (html: string) => [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap((match) => {
  const parsed = JSON.parse(match[1]);
  return Array.isArray(parsed) ? parsed : [parsed];
});
const supportPages = [
  { service: "personal-care" as const, data: PERSONAL_CARE_PAGE },
  { service: "post-hospital-care" as const, data: POST_HOSPITAL_PAGE },
  { service: "assistance-with-daily-living" as const, data: DAILY_LIVING_PAGE },
  { service: "community-participation" as const, data: COMMUNITY_PARTICIPATION_PAGE },
  { service: "complex-care" as const, data: COMPLEX_CARE_PAGE },
  { service: "hospital-at-home" as const, data: HOSPITAL_AT_HOME_PAGE },
  { service: "overnight-support" as const, data: OVERNIGHT_SUPPORT_PAGE },
  { service: "palliative-care" as const, data: PALLIATIVE_CARE_PAGE },
];

function assertClean(value: string, label: string) {
  for (const pattern of BANNED) assert.doesNotMatch(value, pattern, `${label} ${pattern}`);
}

test("PR 98 answer-first intros and suburbs static rendering are on this branch", () => {
  const hub = readFileSync("src/components/sections/PremiumServicesHub.tsx", "utf8");
  assert.ok(hub.includes("SERVICES_HUB_LEAD"));
  assert.equal(SERVICES_HUB_LEAD, "Clinical nursing services are nursing tasks a nurse does in your home. Gentle Care Nursing Services provides these services across Sydney. They can include wound care, medication support and health monitoring.");
  assert.equal(NURSING_CARE_PAGE.intro, "Clinical nursing care is support in your home from an experienced nurse. It can include wound care, medication support and health monitoring. Gentle Care Nursing Services provides this care across Sydney.");
  const suburbs = readFileSync("src/app/suburbs/page.tsx", "utf8");
  assert.match(suburbs, /export const dynamic = "force-static"/);
  assert.doesNotMatch(suburbs.slice(suburbs.indexOf("export const dynamic"), suburbs.indexOf("export const metadata")), /[—–]/);
  assert.match(readFileSync("src/app/page.tsx", "utf8"), /canonical: INTEGRATIONS\.siteUrl,/);
});

test("edited Wave 3 files stay free of banned claims, phones, prices and dashes", () => {
  for (const path of editedFiles) {
    const source = readFileSync(path, "utf8").replace(/leading-(?:tight|relaxed|none|snug|normal|loose)/g, "");
    assertClean(source, path);
  }
  assert.equal(SITE.phone, "1300 004 267");
  assert.equal(SITE.streetAddress, "Level 1/5 George St");
  assert.match(SERVICES_HUB_FAQS.map((item) => item.answer).join(" "), /Level 1\/5 George St, North Strathfield NSW 2137/);
  assert.match(SERVICES_HUB_FAQS.map((item) => item.answer).join(" "), /1300 004 267/);
});

test("services hub publishes answer-first FAQs, FAQPage schema and an overview table", () => {
  const html = decode(render(createElement(PremiumServicesHub)));
  const faq = schemas(html).find((node) => node["@type"] === "FAQPage");
  assert.ok(faq);
  assert.deepEqual(faq.mainEntity.map((item: { name: string }) => item.name), SERVICES_HUB_FAQS.map((item) => item.question));
  assert.match(html, /<table class="care-overview-table">/);
  assert.ok(html.includes(SERVICES_HUB_OVERVIEW.heading));
  for (const item of SERVICES_HUB_FAQS) {
    assert.ok(html.includes(item.question), item.question);
    assert.ok(html.includes(item.answer), item.answer);
    assertClean(`${item.question} ${item.answer}`, item.id);
  }
  for (const row of SERVICES_HUB_OVERVIEW.rows) {
    for (const cell of row) assert.ok(html.includes(cell), cell);
  }
});

test("every standalone service page keeps visible FAQs, FAQPage schema and an overview table", () => {
  const nursingHtml = decode(render(createElement(PremiumNursingCare)));
  const nursingFaqs = mergeServiceFaqs("nursing-care", NURSING_CARE_PAGE.faqs);
  const nursingFaq = schemas(nursingHtml).find((node) => node["@type"] === "FAQPage");
  assert.ok(nursingFaq);
  assert.deepEqual(nursingFaq.mainEntity.map((item: { name: string }) => item.name), nursingFaqs.map((item) => item.question));
  assert.match(nursingHtml, /<table class="care-overview-table">/);
  assert.ok(nursingHtml.includes(SERVICE_OVERVIEWS["nursing-care"].heading));
  for (const item of SERVICE_ANSWER_FAQS["nursing-care"]) assertClean(`${item.question} ${item.answer}`, item.id);

  for (const { service, data } of supportPages) {
    const html = decode(render(createElement(PremiumSupportCare, { service })));
    const faqs = mergeServiceFaqs(service, data.faqs);
    const faq = schemas(html).find((node) => node["@type"] === "FAQPage");
    assert.ok(faq, service);
    assert.deepEqual(faq.mainEntity.map((item: { name: string }) => item.name), faqs.map((item) => item.question));
    assert.match(html, /<table class="care-overview-table">/);
    assert.ok(html.includes(SERVICE_OVERVIEWS[service].heading), service);
    for (const item of SERVICE_ANSWER_FAQS[service]) {
      assert.ok(html.includes(item.question), item.question);
      assert.ok(html.includes(item.answer), item.answer);
      assertClean(`${item.question} ${item.answer}`, item.id);
    }
    for (const row of SERVICE_OVERVIEWS[service].rows) {
      for (const cell of row) {
        assert.ok(html.includes(cell), `${service}: ${cell}`);
        assertClean(cell, service);
      }
    }
  }
});
