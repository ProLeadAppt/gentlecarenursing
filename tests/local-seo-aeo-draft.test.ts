import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { AREAS_CONTENT } from "../src/content/areas-content";
import { SERVICE_REGION_PAGES } from "../src/content/service-regions";
import { SUBURBS } from "../src/content/suburbs";
import { getArticleSchema } from "../src/lib/schema";
import { getAllBlogPosts } from "../src/content/blog";

const BRAND = " | Gentle Care Nursing Services";
const BANNED = [/24\/7/i, /round-the-clock/i, /0401\s*670\s*374/, /\bbest\b/i, /\bleading\b/i, /number one/i, /\bguarantee\b/i, /testimonial/i, /—/, /–/];

test("region pages use distinct local copy and stay inside title and description limits", () => {
  const bodies = AREAS_CONTENT.map((area) => area.body);
  assert.equal(new Set(bodies).size, bodies.length);
  const headlines = AREAS_CONTENT.map((area) => area.headline);
  assert.equal(new Set(headlines).size, headlines.length);
  const areaPage = readFileSync("src/app/areas/[region]/page.tsx", "utf8");
  for (const area of AREAS_CONTENT) {
    const sydneySuffix = /sydney/i.test(area.region) ? "" : ", Sydney";
    const meta = `In-home nursing and personal care in ${area.region}${sydneySuffix}. Registered NDIS provider and DVA Contracted Community Nursing Provider.`;
    assert.ok(meta.length <= 155, `${area.slug} ${meta.length}`);
    for (const pattern of BANNED) {
      assert.doesNotMatch(area.headline, pattern, area.slug);
      assert.doesNotMatch(area.body, pattern, area.slug);
      for (const example of area.examples ?? []) assert.doesNotMatch(example, pattern, area.slug);
    }
    for (const suburb of SUBURBS.filter((suburb) => suburb.region === area.region)) {
      assert.match(areaPage, new RegExp(`href="/suburbs/${suburb.slug}"`));
    }
  }
  const areaTitles = new Map<string, string>();
  for (const match of areaPage.matchAll(/"([^"]+)": "([^"]+)"/g)) {
    if (match[1].includes("West") || match[1].includes("Shore") || match[1].includes("Sydney") || match[1].includes("Hunters") || match[1].includes("Eastern")) {
      areaTitles.set(match[1], match[2]);
    }
  }
  for (const page of SERVICE_REGION_PAGES) {
    const rendered = `${page.metaTitle}${BRAND}`;
    assert.ok(rendered.length <= 60, rendered);
    assert.ok(page.metaDescription.length <= 155, `${page.path} ${page.metaDescription.length}`);
    assert.equal(page.h1.includes("Sydney Sydney"), false, page.h1);
    if (page.serviceSlug === "in-home-nursing-care") {
      const areaTitle = areaTitles.get(page.region.region);
      assert.ok(areaTitle, page.region.region);
      assert.notEqual(`${areaTitle}${BRAND}`, rendered);
    }
  }
});

test("blog posts keep the organisation as author and publish Article schema", () => {
  for (const post of getAllBlogPosts()) {
    assert.equal(post.author.type, "Organization");
    assert.equal(post.author.name, "Gentle Care Nursing Services");
    const schema = getArticleSchema({ ...post, url: `https://gentlecarenursing.com.au/blog/${post.slug}` });
    assert.deepEqual(schema["@type"], ["BlogPosting", "Article"]);
  }
});

test("homepage and contact answer lines use the published phone and no street address", () => {
  const home = readFileSync("src/components/sections/HomePageContent.tsx", "utf8");
  const contact = readFileSync("src/app/contact/page.tsx", "utf8");
  const answer = "Gentle Care Nursing Services provides in-home nursing and personal care across Sydney";
  for (const source of [home, contact]) {
    assert.ok(source.includes(answer));
    assert.match(source, /1300 004 267/);
    assert.match(source, /info@gentlecarenursing.com.au/);
    assert.doesNotMatch(source, /George St|0401\s*670\s*374|24\/7|testimonial/i);
  }
});
