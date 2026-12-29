import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import sitemap from "../src/app/sitemap";
import nextConfig from "../next.config";
import { getLocalBusinessSchema } from "../src/lib/schema";
import { AREAS_SERVED } from "../src/content/areas-served";
import { HOMEPAGE_FAQS } from "../src/content/homepage";
import { FAQ_CATEGORIES } from "../src/content/faq";
import { OUT_OF_AREA_REDIRECTS, OUT_OF_AREA_REDIRECT_TARGET } from "../src/content/out-of-area-redirects";

const REMOVED_AREA_NAMES = [
  "Western Sydney",
  "South Sydney",
  "Northern Beaches",
  "Greater Sydney",
  "Central Coast",
  "Manly",
  "Dee Why",
  "Parramatta",
  "Liverpool",
  "Hurstville",
  "Sutherland",
  "Cronulla",
] as const;

const CONFIRMED_SERVED_SUBURBS = [
  "Randwick",
  "Bondi",
  "Sydney CBD",
  "Surry Hills",
  "Ashfield",
  "Homebush",
  "Croydon",
] as const;

const SERVED_AREA_FILES = [
  "src/content/areas-served.ts",
  "src/content/areas-content.ts",
  "src/content/homepage.ts",
  "src/content/faq.ts",
  "src/lib/schema.ts",
  "src/content/services.ts",
  "src/content/conditions.ts",
  "src/content/blog-navigation.ts",
  "public/llms.txt",
  "public/llms-full.txt",
  "public/ai-index.json",
  "src/app/areas/page.tsx",
  "src/app/suburbs/page.tsx",
  "src/components/sections/HomePageContent.tsx",
  "src/components/sections/PremiumCommunityNursing.tsx",
] as const;

const walk = (dir: string): string[] =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory() ? walk(join(dir, entry.name)) : [join(dir, entry.name)],
  );

test("served-area sources and schema omit removed area names", () => {
  const schema = getLocalBusinessSchema();
  const schemaText = JSON.stringify(schema.areaServed);
  for (const name of REMOVED_AREA_NAMES) {
    assert.doesNotMatch(schemaText, new RegExp(name, "i"), `schema ${name}`);
  }
  assert.deepEqual(
    AREAS_SERVED.map((area) => area.region),
    ["Lower North Shore", "Hunters Hill and surrounding areas", "Inner West", "Eastern Suburbs"],
  );
  assert.ok(AREAS_SERVED.find((area) => area.slug === "hunters-hill-and-surrounds")?.suburbs.includes("Ryde"));
  assert.ok(AREAS_SERVED.find((area) => area.slug === "hunters-hill-and-surrounds")?.suburbs.includes("Putney"));
  assert.ok(AREAS_SERVED.find((area) => area.slug === "hunters-hill-and-surrounds")?.suburbs.includes("Gladesville"));
  assert.ok(AREAS_SERVED.find((area) => area.slug === "hunters-hill-and-surrounds")?.suburbs.includes("Hunters Hill"));
  const eastern = AREAS_SERVED.find((area) => area.slug === "sydney-cbd-east")?.suburbs ?? [];
  const innerWest = AREAS_SERVED.find((area) => area.slug === "inner-west")?.suburbs ?? [];
  for (const name of ["Randwick", "Bondi", "Sydney CBD", "Surry Hills"]) assert.ok(eastern.includes(name), name);
  for (const name of ["Ashfield", "Homebush", "Croydon"]) assert.ok(innerWest.includes(name), name);
  const servedPlaces = (schema.areaServed as Array<{ name: string }>).map((place) => place.name);
  for (const name of CONFIRMED_SERVED_SUBURBS) assert.ok(servedPlaces.includes(name), name);
  for (const path of ["public/llms.txt", "public/llms-full.txt", "public/ai-index.json", "src/content/faq.ts", "src/content/homepage.ts"]) {
    const source = readFileSync(path, "utf8");
    for (const name of CONFIRMED_SERVED_SUBURBS) assert.match(source, new RegExp(name), `${path} ${name}`);
  }
  for (const path of SERVED_AREA_FILES) {
    const source = readFileSync(path, "utf8");
    for (const name of REMOVED_AREA_NAMES) {
      assert.doesNotMatch(source, new RegExp(name, "i"), `${path} ${name}`);
    }
  }
  const homepageAreas = HOMEPAGE_FAQS.find((item) => item.id === "service-areas")?.answer ?? "";
  const faqAreas = FAQ_CATEGORIES.flatMap((category) => category.items).find((item) => item.id === "service-areas")?.answer ?? "";
  assert.equal(homepageAreas, faqAreas);
  assert.match(homepageAreas, /Lower North Shore/);
  assert.match(homepageAreas, /Hunters Hill and surrounding areas/);
  assert.equal(HOMEPAGE_FAQS.length, 4);
});

test("out-of-area URLs 301 to /areas in one hop and are absent from the sitemap", async () => {
  assert.equal(OUT_OF_AREA_REDIRECTS.length, 25);
  assert.ok(nextConfig.redirects);
  const rules = await nextConfig.redirects();
  const sitemapPaths = new Set(sitemap().map((entry) => new URL(entry.url).pathname));
  for (const source of OUT_OF_AREA_REDIRECTS) {
    const rule = rules.find((item) => item.source === source);
    assert.ok(rule, source);
    assert.equal(rule.destination, OUT_OF_AREA_REDIRECT_TARGET);
    assert.equal("statusCode" in rule ? rule.statusCode : undefined, 301);
    assert.equal(sitemapPaths.has(source), false, source);
    assert.equal(
      rules.some((item) => item.source === OUT_OF_AREA_REDIRECT_TARGET),
      false,
      "redirect target must not itself redirect",
    );
  }
});

test("internal source links do not point at redirected out-of-area URLs", () => {
  const files = [...walk("src"), ...walk("public")].filter((path) => /\.(?:tsx?|txt|json)$/.test(path));
  for (const path of files) {
    if (path.endsWith("out-of-area-redirects.ts")) continue;
    const source = readFileSync(path, "utf8");
    for (const href of OUT_OF_AREA_REDIRECTS) {
      assert.equal(source.includes(href), false, `${path} ${href}`);
    }
  }
});

test("homepage no longer publishes a service areas section", () => {
  const homepage = readFileSync("src/components/sections/HomePageContent.tsx", "utf8");
  assert.doesNotMatch(homepage, /home-areas-title|Areas we serve|See the suburbs we cover/);
  assert.match(homepage, /id="get-in-touch"/);
});
