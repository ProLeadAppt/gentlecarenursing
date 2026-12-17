import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import sitemap from "../src/app/sitemap";
import { NURSING_CARE_PAGE } from "../src/content/services";

const BANNED = /24\/7|round-the-clock|0485\s*014\s*841|0401\s*670\s*374|\b(?:best|leading|guarantee)\b|\$\d|award/i;

test("draft answer-first intros stay plain and do not add banned claims", () => {
  const hub = readFileSync("src/components/sections/PremiumServicesHub.tsx", "utf8");
  const servicesLead = "Clinical nursing services are nursing tasks a nurse does in your home. Gentle Care Nursing Services provides these services across Sydney. They can include wound care, medication support and health monitoring.";
  assert.ok(hub.includes(servicesLead));
  assert.ok(hub.includes('data-copy-status="draft-for-gemma"'));
  assert.equal(NURSING_CARE_PAGE.intro, "Clinical nursing care is support in your home from an experienced nurse. It can include wound care, medication support and health monitoring. Gentle Care Nursing Services provides this care across Sydney.");
  assert.doesNotMatch(servicesLead, BANNED);
  assert.doesNotMatch(NURSING_CARE_PAGE.intro, BANNED);
  assert.doesNotMatch(`${servicesLead} ${NURSING_CARE_PAGE.intro}`, /[—–]/);
});

test("home sitemap loc matches the rendered root canonical", () => {
  const home = sitemap().find((entry) => new URL(entry.url).pathname === "/" && new URL(entry.url).search === "");
  assert.equal(home?.url, "https://gentlecarenursing.com.au");
  assert.match(readFileSync("src/app/page.tsx", "utf8"), /canonical: INTEGRATIONS\.siteUrl,/);
});

test("homepage hero decodes with the image request and suburbs stays static", () => {
  assert.match(readFileSync("src/components/sections/HomePageContent.tsx", "utf8"), /decoding="sync"/);
  assert.match(readFileSync("src/app/suburbs/page.tsx", "utf8"), /export const dynamic = "force-static"/);
});
