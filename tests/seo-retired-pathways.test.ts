import test from "node:test";
import assert from "node:assert/strict";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import config from "../next.config";
import HomePageContent from "../src/components/sections/HomePageContent";

const expected = {
  "/compare/dva-community-nursing-vs-private-nursing": "/dva",
  "/compare/in-home-nursing-vs-residential-aged-care": "/aged-care",
  "/compare/registered-ndis-provider-vs-non-registered": "/ndis",
  "/compare/clinician-led-vs-agency-staff": "/services/nursing-care",
  "/compare": "/services",
  "/guides/in-home-care-after-stroke": "/services/post-hospital-care",
  "/guides/in-home-care-for-dementia": "/aged-care",
  "/guides/in-home-care-for-chronic-wounds": "/services/nursing-care",
  "/guides/support-for-family-carers-and-burnout": "/blog/tips-for-family-carers-avoiding-burnout",
  "/guides": "/blog",
  "/glossary": "/faq",
  "/care-finder": "/contact",
};

test("only the twelve existing retired routes get exact, single-hop permanent redirects", async () => {
  assert.ok(config.redirects, "retired routes need explicit redirects");
  const rules = await config.redirects();
  const retired = rules.filter(rule => Object.hasOwn(expected, rule.source));
  assert.equal(retired.length, Object.keys(expected).length);
  assert.deepEqual(Object.fromEntries(retired.map(rule => [rule.source, rule.destination])), expected);
  for (const rule of retired) {
    assert.ok("statusCode" in rule);
    assert.equal(rule.statusCode, 301);
    assert.ok(!rules.some(other => other.source === rule.destination), "no chained target");
    assert.doesNotMatch(rule.source, /[:*]/, "no catch-all");
  }
});

test("homepage routes private nursing and NDIS users with descriptive links while preserving DVA, clinical and referral CTAs", () => {
  const html = renderToStaticMarkup(createElement(HomePageContent));
  const links = [...html.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/g)].map(([, attr, body]) => [attr.match(/href="([^"]+)"/)?.[1], body.replace(/<[^>]*>/g, "").trim()]);
  assert.ok(links.some(([url, label]) => url === "/ndis" && label === "Explore NDIS nursing and support"));
  assert.ok(links.some(([url, label]) => url === "/private-nursing" && label === "Explore private nursing at home"));
  assert.ok(links.some(([url, label]) => url === "/dva" && label === "Explore DVA community nursing"));
  assert.ok(links.some(([url, label]) => url === "/services/nursing-care" && label === "Explore in-home clinical nursing"));
  assert.deepEqual(links.filter(([url]) => url === "#get-in-touch").map(([, label]) => label), ["Request Care"]);
  assert.ok(links.some(([url, label]) => url === "/referral" && label === "Make a Referral"));
  assert.ok(links.some(([url, label]) => url === "/referral" && label === "Referral form"));
});
