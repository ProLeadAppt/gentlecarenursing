import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { createElement, type ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { FormModalProvider } from "../src/contexts/FormModalContext";
import { PremiumFundingCare } from "../src/components/sections/PremiumFundingCare";
import { PremiumSupportCare } from "../src/components/sections/PremiumSupportCare";
import { PremiumServicesHub } from "../src/components/sections/PremiumServicesHub";
import { PremiumCommunityNursing } from "../src/components/sections/PremiumCommunityNursing";
import { PRIVATE_NURSING_HOME_ANSWER, POST_HOSPITAL_HOME_ANSWER } from "../src/content/nursing-answers";
import { getServiceRegionPage } from "../src/content/service-regions";
import { SITE } from "../src/lib/constants";

const nativeRequire = createRequire(import.meta.url);
nativeRequire.extensions[".css"] = () => undefined;

const BANNED = [/24\/7/i, /24 hour/i, /round-the-clock/i, /always[- ]available/i, /0401\s*670\s*374/, /0485\s*014\s*841/, /\bbest\b/i, /\bleading\b/i, /\bguarantee\b/i, /testimonial/i, /\baward\b/i, /—/, /–/];
const render = (child: ReactNode) => renderToStaticMarkup(createElement(FormModalProvider, null, child));
const decode = (value: string) => value.replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, "&");
const text = (html: string) => decode(html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "").replace(/<[^>]*>/g, " ")).replace(/\s+/g, " ").trim();
const linkTexts = (html: string, href: string) => [...html.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/g)]
  .filter(([, attrs]) => attrs.includes(`href="${href}"`))
  .map(([, , body]) => text(body));

const privateHtml = decode(render(createElement(PremiumFundingCare, { pathway: "private-nursing" })));
const postHospitalHtml = decode(render(createElement(PremiumSupportCare, { service: "post-hospital-care" })));
const dvaHtml = decode(render(createElement(PremiumFundingCare, { pathway: "dva" })));
const servicesHtml = decode(render(createElement(PremiumServicesHub)));
const communityHtml = decode(render(createElement(PremiumCommunityNursing)));

test("private nursing and post-hospital titles stay on the agreed ownership pages", () => {
  const privatePage = readFileSync("src/app/private-nursing/page.tsx", "utf8");
  const postHospitalPage = readFileSync("src/app/services/post-hospital-care/page.tsx", "utf8");
  assert.match(privatePage, /const title = "Private Nursing Sydney \| Nurses at Home \| Gentle Care";/);
  assert.equal("Private Nursing Sydney | Nurses at Home | Gentle Care".length, 53);
  assert.match(postHospitalPage, /const title = "Post-Hospital Nursing Care at Home Sydney \| Gentle Care";/);
  assert.equal("Post-Hospital Nursing Care at Home Sydney | Gentle Care".length <= 60, true);
  assert.match(postHospitalPage, /title: \{ absolute: title \}/);
  assert.doesNotMatch(readFileSync("src/app/page.tsx", "utf8"), /Post-Hospital Nursing Care at Home Sydney/);
  assert.doesNotMatch(readFileSync("src/app/areas/page.tsx", "utf8"), /private nursing at home/);
});

test("private nursing and post-hospital pages publish the short answer blocks near the top", () => {
  assert.equal((privateHtml.match(/<h1\b/g) ?? []).length, 1);
  assert.equal((postHospitalHtml.match(/<h1\b/g) ?? []).length, 1);
  assert.ok(text(privateHtml).includes(PRIVATE_NURSING_HOME_ANSWER.question));
  assert.ok(text(privateHtml).includes(PRIVATE_NURSING_HOME_ANSWER.answer));
  assert.ok(text(privateHtml).indexOf(PRIVATE_NURSING_HOME_ANSWER.answer) < text(privateHtml).indexOf("When you need nursing or personal care"));
  assert.ok(text(postHospitalHtml).includes(POST_HOSPITAL_HOME_ANSWER.question));
  assert.ok(text(postHospitalHtml).includes(POST_HOSPITAL_HOME_ANSWER.answer));
  assert.ok(text(postHospitalHtml).indexOf(POST_HOSPITAL_HOME_ANSWER.answer) < text(postHospitalHtml).indexOf("Leaving hospital can feel overwhelming"));
  for (const answer of [PRIVATE_NURSING_HOME_ANSWER.answer, POST_HOSPITAL_HOME_ANSWER.answer]) {
    const sentences = answer.split(/(?<=\.)\s+/).filter(Boolean);
    assert.ok(sentences.length >= 2 && sentences.length <= 4, answer);
  }
});

test("post-hospital and private nursing link to the Parkinson's condition page", () => {
  assert.ok(privateHtml.includes('href="/conditions/parkinsons-disease"'));
  assert.ok(postHospitalHtml.includes('href="/conditions/parkinsons-disease"'));
  assert.ok(existsSync("src/app/conditions/[condition]/page.tsx"));
});

test("services and community nursing use the private nursing at home anchor", () => {
  assert.ok(linkTexts(servicesHtml, "/private-nursing").includes("private nursing at home"));
  assert.ok(linkTexts(communityHtml, "/private-nursing").includes("private nursing at home"));
});

test("DVA hub and region pages link to each other and stay region-qualified", async () => {
  const linkedRegionSlugs = ["inner-west", "sydney-cbd-east", "north-shore"];
  const redirectedRegionSlugs = ["western-sydney", "south-sydney", "northern-beaches"];
  for (const slug of linkedRegionSlugs) {
    assert.ok(dvaHtml.includes(`href="/services/dva-community-nursing/${slug}"`), slug);
  }
  for (const slug of redirectedRegionSlugs) {
    assert.equal(dvaHtml.includes(`href="/services/dva-community-nursing/${slug}"`), false, slug);
  }
  const route = nativeRequire("../src/app/services/[service]/[region]/page.tsx") as {
    default: (props: { params: Promise<{ service: string; region: string }> }) => Promise<ReactNode>;
    generateMetadata: (props: { params: Promise<{ service: string; region: string }> }) => Promise<{ title?: string }>;
  };
  for (const slug of linkedRegionSlugs) {
    const html = decode(render(await route.default({ params: Promise.resolve({ service: "dva-community-nursing", region: slug }) })));
    assert.ok(linkTexts(html, "/dva").includes("DVA community nursing"), slug);
    assert.equal((html.match(/<h1\b/g) ?? []).length, 1);
  }
  for (const slug of redirectedRegionSlugs) {
    const html = decode(render(await route.default({ params: Promise.resolve({ service: "dva-community-nursing", region: slug }) })));
    assert.equal(linkTexts(html, "/dva").includes("DVA community nursing"), false, slug);
    assert.ok(linkTexts(html, "/dva").includes("DVA Community Nursing (overview)"), slug);
    assert.equal((html.match(/<h1\b/g) ?? []).length, 1);
  }
  const cbd = getServiceRegionPage("dva-community-nursing", "sydney-cbd-east");
  assert.equal(cbd?.metaTitle, "DVA Nursing CBD & East");
  assert.match(cbd?.hero ?? "", /Sydney CBD & East/);
  assert.doesNotMatch(cbd?.metaTitle ?? "", /^DVA Community Nursing Sydney$/);
  const metadata = await route.generateMetadata({ params: Promise.resolve({ service: "dva-community-nursing", region: "sydney-cbd-east" }) });
  assert.equal(metadata.title, "DVA Nursing CBD & East");
});

test("changed nursing competition files stay free of banned claims, phones and dashes", () => {
  const files = [
    "src/content/nursing-answers.ts",
    "src/app/services/post-hospital-care/page.tsx",
    "src/components/sections/PremiumFundingCare.tsx",
    "src/components/sections/PremiumSupportCare.tsx",
    "src/components/sections/PremiumServicesHub.tsx",
    "src/components/sections/PremiumCommunityNursing.tsx",
  ];
  for (const path of files) {
    const source = readFileSync(path, "utf8").replace(/leading-(?:tight|relaxed|none|snug|normal|loose|\[[^\]]+\])/g, "");
    for (const pattern of BANNED) assert.doesNotMatch(source, pattern, `${path} ${pattern}`);
  }
  const newCopy = [
    PRIVATE_NURSING_HOME_ANSWER.question,
    PRIVATE_NURSING_HOME_ANSWER.answer,
    POST_HOSPITAL_HOME_ANSWER.question,
    POST_HOSPITAL_HOME_ANSWER.answer,
    "Parkinson's disease nursing",
    "In-home nursing and personal care for people living with Parkinson's.",
    "DVA community nursing by Sydney region",
    "These pages cover DVA community nursing in each Sydney region. The main DVA page is the starting point for eligibility and referrals.",
    "private nursing at home",
    "DVA community nursing",
  ];
  for (const value of newCopy) {
    for (const pattern of BANNED) assert.doesNotMatch(value, pattern, value);
  }
  assert.equal(SITE.phone, "1300 004 267");
  assert.equal(SITE.streetAddress, "Level 1/5 George St");
});
