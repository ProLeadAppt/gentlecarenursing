import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { PremiumCommunityNursing } from "../src/components/sections/PremiumCommunityNursing";
import { PremiumServicesHub } from "../src/components/sections/PremiumServicesHub";
import { PremiumNursingCare } from "../src/components/sections/PremiumNursingCare";
import { PremiumSupportCare } from "../src/components/sections/PremiumSupportCare";
import { PremiumFundingCare } from "../src/components/sections/PremiumFundingCare";
import { FormModalProvider } from "../src/contexts/FormModalContext";
import { CONDITIONS } from "../src/content/conditions";
import { CONDITION_CARE_LINKS, DAILY_LIVING_LINK } from "../src/content/condition-care-links";
import { NURSING_FACT_ANSWERS } from "../src/content/nursing-answers";
import { AGED_CARE_PAGE, PRIVATE_NURSING_PAGE } from "../src/content/services";
import { SITE } from "../src/lib/constants";

const BANNED = [/24\/7/i, /24 hour/i, /round-the-clock/i, /0401\s*670\s*374/, /0485\s*014\s*841/, /\bbest\b/i, /\bleading\b/i, /\bguarantee\b/i, /testimonial/i, /\baward\b/i, /\btrusted\b/i, /—/, /–/, /\$\d/];
const render = (child: React.ReactNode) => renderToStaticMarkup(createElement(FormModalProvider, null, child));
const decode = (value: string) => value.replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, "&");
const links = (html: string) => [...html.matchAll(/<a\b[^>]*href="([^"]+)"/g)].map((match) => decode(match[1]));
const changedFiles = [
  "src/content/nursing-answers.ts",
  "src/content/condition-care-links.ts",
  "src/components/sections/NursingAnswerBlock.tsx",
  "src/components/sections/ConditionCareLinks.tsx",
  "src/components/sections/HomePageContent.tsx",
  "src/components/sections/PremiumServicesHub.tsx",
  "src/components/sections/PremiumNursingCare.tsx",
  "src/components/sections/PremiumSupportCare.tsx",
];

test("condition and daily living slugs match published routes", () => {
  assert.deepEqual(CONDITIONS.map((entry) => entry.slug), [
    "multiple-sclerosis",
    "motor-neurone-disease",
    "parkinsons-disease",
    "spinal-cord-injury",
    "acquired-brain-injury",
    "cerebral-palsy",
  ]);
  assert.deepEqual(CONDITION_CARE_LINKS.map((link) => link.href), CONDITIONS.map((entry) => `/conditions/${entry.slug}`));
  assert.equal(DAILY_LIVING_LINK.href, "/services/assistance-with-daily-living");
  assert.ok(existsSync("src/app/services/assistance-with-daily-living/page.tsx"));
  assert.ok(existsSync("src/app/conditions/[condition]/page.tsx"));
});

test("nursing care and complex care publish followed links to every condition page and daily living", () => {
  const nursing = decode(render(createElement(PremiumNursingCare)));
  const complex = decode(render(createElement(PremiumSupportCare, { service: "complex-care" })));
  for (const html of [nursing, complex]) {
    for (const link of CONDITION_CARE_LINKS) assert.ok(links(html).includes(link.href), link.href);
    assert.ok(links(html).includes(DAILY_LIVING_LINK.href));
    assert.doesNotMatch(html, /rel="nofollow"/);
  }
});

test("community nursing, services hub and nursing care publish the three factual answer blocks", () => {
  const pages = [
    decode(render(createElement(PremiumCommunityNursing))),
    decode(render(createElement(PremiumServicesHub))),
    decode(render(createElement(PremiumNursingCare))),
  ];
  for (const html of pages) {
    for (const item of NURSING_FACT_ANSWERS) {
      assert.ok(html.includes(item.question), item.question);
      assert.ok(html.includes(item.answer), item.answer);
    }
  }
});

test("aged care and private nursing reuse the published AHPRA-registered nurse wording", () => {
  const sentence = "Clinical care is delivered or supervised by AHPRA-registered nurses.";
  assert.ok(AGED_CARE_PAGE.intro.includes(sentence));
  assert.ok(PRIVATE_NURSING_PAGE.intro.includes(sentence));
  assert.match(readFileSync("src/content/services.ts", "utf8"), /Clinical care delivered or supervised by AHPRA-registered nurses/);
  for (const pathway of ["aged-care", "private-nursing"] as const) {
    const html = decode(render(createElement(PremiumFundingCare, { pathway })));
    assert.ok(html.includes(sentence), pathway);
  }
});

test("changed Batch F files stay free of banned claims, phones, prices and dashes", () => {
  for (const path of changedFiles) {
    const source = readFileSync(path, "utf8").replace(/leading-(?:tight|relaxed|none|snug|normal|loose)/g, "");
    for (const pattern of BANNED) assert.doesNotMatch(source, pattern, `${path} ${pattern}`);
  }
  const sentence = "Clinical care is delivered or supervised by AHPRA-registered nurses.";
  for (const pattern of BANNED) assert.doesNotMatch(sentence, pattern, sentence);
  assert.equal(SITE.phone, "1300 004 267");
  assert.equal(SITE.streetAddress, "Level 1/5 George St");
});
