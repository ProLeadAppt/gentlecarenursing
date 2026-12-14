import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { SERVICE_REGION_PAGES } from "../src/content/service-regions";
import { getLocalBusinessSchema, getOrganizationSchema } from "../src/lib/schema";
import { SITE } from "../src/lib/constants";

const require = createRequire(import.meta.url);
require.extensions[".css"] = () => undefined;

const BRAND_SUFFIX = " | Gentle Care Nursing Services";

test("service-region titles keep the layout brand suffix inside 60 characters", () => {
  assert.equal(readFileSync("src/content/service-regions.ts", "utf8").includes("SERVICE_REGION_META"), false);
  assert.equal(readFileSync("src/content/service-regions.ts", "utf8").includes("fitRegionCopy"), false);
  for (const page of SERVICE_REGION_PAGES) {
    const rendered = `${page.metaTitle}${BRAND_SUFFIX}`;
    assert.ok(rendered.length <= 60, `${page.path} title ${rendered.length}: ${rendered}`);
    assert.ok(page.metaDescription.length <= 155, `${page.path} description ${page.metaDescription.length}`);
    assert.ok(page.metaDescription.includes("1300 004 267"), page.path);
    assert.equal((page.h1.match(/<h1/g) ?? []).length, 0);
    assert.doesNotMatch(page.metaDescription, /, Sydney\./);
  }
});

test("shared NAP constants feed schema without a new business type or postal geo fields", () => {
  const local = getLocalBusinessSchema();
  const organisation = getOrganizationSchema();
  assert.deepEqual(local["@type"], ["Organization", "MedicalBusiness"]);
  assert.equal(local.address.streetAddress, SITE.streetAddress);
  assert.equal(organisation.address.streetAddress, SITE.streetAddress);
  assert.equal(local.address.addressLocality, "North Strathfield");
  assert.deepEqual(local.geo, {
    "@type": "GeoCoordinates",
    latitude: -33.864,
    longitude: 151.093,
  });
  assert.deepEqual(local.openingHoursSpecification, {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "08:00",
    closes: "17:00",
  });
  assert.equal(SITE.phone, "1300 004 267");
  assert.equal(SITE.officeHours, "Mon to Fri 8am to 5pm");
});

test("office hours are visible and the street address is not added to the contact page", () => {
  const contact = readFileSync("src/app/contact/page.tsx", "utf8");
  const footer = readFileSync("src/components/layout/Footer.tsx", "utf8");
  assert.match(contact, /SITE\.officeHours/);
  assert.match(contact, /North Strathfield office/);
  assert.doesNotMatch(contact, /George St|SITE\.address|SITE\.streetAddress/);
  assert.match(footer, /SITE\.address/);
  assert.match(footer, /Office open \{SITE\.officeHours\}/);
  assert.match(footer, /href="https:\/\/www\.munyal\.com\.au\/"/);
});

test("deploy previews close the Netlify drawer and host redirects stay on the apex", () => {
  const layout = readFileSync("src/app/layout.tsx", "utf8");
  assert.match(layout, /ntl-drawer-initial-state/);
  assert.match(layout, /gentlecarenursing\.com\.au/);
  assert.match(layout, /<AhrefsWebAnalytics \/>/);
  const netlify = readFileSync("netlify.toml", "utf8");
  assert.match(netlify, /Host = \["www\.gentlecarenursing\.com\.au"\]/);
  assert.match(netlify, /https:\/\/analytics\.ahrefs\.com/);
  assert.doesNotMatch(layout, /24\/7|0401 670 374/);
});
