import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { type ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { SUBURBS } from "../src/content/suburbs";
import sitemap from "../src/app/sitemap";
import { INTEGRATIONS } from "../src/config/integrations";

const nativeRequire = createRequire(import.meta.url);
nativeRequire.extensions[".css"] = () => undefined;

const BANNED = [/24\/7/i, /round-the-clock/i, /0401\s*670\s*374/, /0485\s*014\s*841/, /\bbest\b/i, /\bleading\b/i, /\bguarantee\b/i, /testimonial/i, /\baward\b/i, /—/, /–/, /\$\d/];
const editedFiles = [
  "src/app/page.tsx",
  "src/app/sitemap.ts",
  "src/content/suburbs.ts",
  "src/app/suburbs/[suburb]/page.tsx",
  "src/lib/sitemap-dates.ts",
];

function suburbRoute() {
  return nativeRequire("../src/app/suburbs/[suburb]/page.tsx") as {
    default: (props: { params: Promise<{ suburb: string }> }) => Promise<ReactNode>;
    generateMetadata: (props: { params: Promise<{ suburb: string }> }) => Promise<{ alternates?: { canonical?: string } }>;
  };
}

function visibleText(html: string) {
  return html.replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

test("homepage canonical and sitemap match the live preferred URL without a trailing slash", () => {
  const homePage = readFileSync("src/app/page.tsx", "utf8");
  assert.match(homePage, /canonical: INTEGRATIONS\.siteUrl,/);
  assert.doesNotMatch(homePage, /canonical: `\$\{INTEGRATIONS\.siteUrl\}\/`/);
  assert.equal(INTEGRATIONS.siteUrl, "https://gentlecarenursing.com.au");
  const home = sitemap().find((entry) => new URL(entry.url).pathname === "/");
  assert.ok(home);
  assert.equal(home.url, "https://gentlecarenursing.com.au");
});

test("edited Wave 2 files stay free of banned claims, phones, prices and dashes", () => {
  for (const path of editedFiles) {
    const source = readFileSync(path, "utf8").replace(/leading-(?:tight|relaxed|none|snug|normal|loose)/g, "");
    for (const pattern of BANNED) assert.doesNotMatch(source, pattern, `${path} ${pattern}`);
  }
  assert.match(readFileSync("src/lib/constants.ts", "utf8"), /Level 1\/5 George St/);
  assert.match(readFileSync("src/content/suburbs.ts", "utf8"), /Level 1\/5 George Street in North Strathfield/);
});

test("every suburb page has unique local copy, question headings, visible FAQs and FAQPage schema", async () => {
  const route = suburbRoute();
  const headings = new Set<string>();
  const bodies = new Set<string>();
  for (const suburb of SUBURBS) {
    assert.ok(suburb.sections.length >= 4, suburb.slug);
    assert.ok(suburb.faqs.length >= 4, suburb.slug);
    for (const section of suburb.sections) {
      assert.match(section.heading, /\?$/);
      assert.equal(headings.has(section.heading), false, section.heading);
      headings.add(section.heading);
      assert.equal(bodies.has(section.body), false, suburb.slug);
      bodies.add(section.body);
      assert.match(`${section.heading} ${section.body}`, new RegExp(suburb.name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
    }
    const html = renderToStaticMarkup(await route.default({ params: Promise.resolve({ suburb: suburb.slug }) }));
    const text = visibleText(html);
    const words = text.split(" ").filter(Boolean);
    assert.ok(words.length >= 600, `${suburb.slug} ${words.length}`);
    assert.match(html, /FAQPage/);
    for (const item of suburb.faqs) {
      assert.ok(html.includes(item.question), item.question);
      assert.ok(html.includes(item.answer), item.answer);
      for (const pattern of BANNED) {
        assert.doesNotMatch(`${item.question} ${item.answer}`, pattern, item.id);
      }
    }
    const schemas = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap((match) => JSON.parse(match[1]));
    const faq = schemas.find((node: { "@type"?: string }) => node["@type"] === "FAQPage") as { mainEntity: { name: string }[] } | undefined;
    assert.ok(faq, suburb.slug);
    assert.deepEqual(faq.mainEntity.map((item) => item.name), suburb.faqs.map((item) => item.question));
    const metadata = await route.generateMetadata({ params: Promise.resolve({ suburb: suburb.slug }) });
    assert.equal(metadata.alternates?.canonical, `${INTEGRATIONS.siteUrl}/suburbs/${suburb.slug}`);
    assert.match(html, /1300 004 267/);
    assert.doesNotMatch(html, /0401\s*670\s*374|0485\s*014\s*841|24\/7|round-the-clock/i);
  }
});

test("Strathfield keeps the office distinction and community nursing pathway", async () => {
  const route = suburbRoute();
  const html = renderToStaticMarkup(await route.default({ params: Promise.resolve({ suburb: "strathfield" }) }));
  assert.match(html, /North Strathfield, not in Strathfield/);
  assert.match(html, /href="\/community-nursing"/);
  assert.match(html, /Community nursing in Strathfield/);
  assert.match(html, /Level 1\/5 George St, North Strathfield NSW 2137/);
});
