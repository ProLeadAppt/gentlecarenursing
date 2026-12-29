import test from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import HomePageContent from "../src/components/sections/HomePageContent";
import { PremiumFundingCare } from "../src/components/sections/PremiumFundingCare";
import { FormModalProvider } from "../src/contexts/FormModalContext";

const home = renderToStaticMarkup(createElement(HomePageContent));
const dva = renderToStaticMarkup(createElement(FormModalProvider, null, createElement(PremiumFundingCare, { pathway: "dva" })));
const textOnly = (value: string) => value.replace(/<[^>]*>/g, "").trim();
function linkTexts(html: string, href: string) {
  return [...html.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/g)]
    .filter(([, attrs]) => attrs.includes(`href="${href}"`))
    .map(([, , content]) => textOnly(content));
}

test("home exposes descriptive DVA and in-home clinical nursing links", () => {
  assert.deepEqual(linkTexts(home, "/dva"), ["DVA community nursing for eligible veterans", "Explore DVA community nursing"]);
  assert.deepEqual(linkTexts(home, "/services/nursing-care"), ["Explore in-home clinical nursing", "Clinical nursing overview"]);
});

test("home keeps the existing inline hero CTA while exposing a direct referral form", () => {
  assert.deepEqual(linkTexts(home, "/referral"), ["Referral form"]);
  assert.deepEqual(linkTexts(home, "#get-in-touch"), ["Request Care", "Make a Referral"]);
  assert.ok(existsSync("src/app/referral/page.tsx"));
});

test("DVA page links clinical nursing and the existing referral pathway", () => {
  assert.deepEqual(linkTexts(dva, "/services/nursing-care"), ["Explore Clinical nursing at home"]);
  assert.ok(linkTexts(dva, "/referral").length);
  assert.ok(existsSync("src/app/services/nursing-care/page.tsx"));
});

test("DVA referral question matches common search intent without changing eligibility or referral answer", () => {
  const question = "How do I arrange DVA community nursing in Sydney?";
  assert.ok(dva.includes(question));
  assert.match(dva, /subject to DVA eligibility and clinical assessment/);
  const scripts = [...dva.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap(([, json]) => JSON.parse(json));
  const faq = scripts.find(schema => schema["@type"] === "FAQPage");
  const item = faq.mainEntity.find((item: { name: string }) => item.name === question);
  assert.equal(item.acceptedAnswer.text, "Submit an enquiry through our Request Care form, or contact us directly. We'll work with the veteran, their family, and their treating team to arrange appropriate care.");
});
