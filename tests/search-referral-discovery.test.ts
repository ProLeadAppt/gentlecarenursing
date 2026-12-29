import test from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import HomePageContent from "../src/components/sections/HomePageContent";
import { DvaHubPage } from "../src/components/sections/DvaHubPage";
import { FormModalProvider } from "../src/contexts/FormModalContext";
import { DVA_HUB_FAQS } from "../src/content/dva-pages";

const home = renderToStaticMarkup(createElement(HomePageContent));
const dva = renderToStaticMarkup(createElement(FormModalProvider, null, createElement(DvaHubPage)));
const textOnly = (value: string) => value.replace(/<[^>]*>/g, "").trim();
function linkTexts(html: string, href: string) {
  return [...html.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/g)]
    .filter(([, attrs]) => attrs.includes(`href="${href}"`))
    .map(([, , content]) => textOnly(content));
}

test("home exposes descriptive DVA and in-home clinical nursing links", () => {
  assert.deepEqual(linkTexts(home, "/dva"), ["Explore DVA community nursing"]);
  assert.deepEqual(linkTexts(home, "/services/nursing-care"), ["Explore in-home clinical nursing"]);
});

test("home keeps the existing inline hero CTA while exposing a direct referral form", () => {
  assert.deepEqual(linkTexts(home, "/referral"), ["Make a Referral", "Referral form"]);
  assert.deepEqual(linkTexts(home, "#get-in-touch"), ["Request Care"]);
  assert.ok(existsSync("src/app/referral/page.tsx"));
});

test("DVA page links clinical nursing and the existing referral pathway", () => {
  assert.ok(linkTexts(dva, "/services/nursing-care").includes("Nursing care at home"));
  assert.ok(linkTexts(dva, "/referral").length);
  assert.ok(existsSync("src/app/services/nursing-care/page.tsx"));
});

test("DVA referral question matches common search intent without changing eligibility or referral answer", () => {
  const question = "Who can write the referral?";
  assert.ok(dva.includes(question));
  const scripts = [...dva.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap(([, json]) => JSON.parse(json));
  const faq = scripts.find(schema => schema["@type"] === "FAQPage");
  const item = faq.mainEntity.find((entry: { name: string }) => entry.name === question);
  assert.equal(item.acceptedAnswer.text, DVA_HUB_FAQS.find((entry) => entry.question === question)?.answer);
});
