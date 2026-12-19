import test from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import sitemap from "../src/app/sitemap";
import { getBlogPostBySlug } from "../src/content/blog";
import { getArticleSchema } from "../src/lib/schema";

const AUDITED_BLOG_DATES: Record<string, { publishedAt: string; updatedAt: string }> = {
  "choosing-the-right-home-care-provider": { publishedAt: "2025-10-08", updatedAt: "2026-12-14" },
  "understanding-ndis-in-home-nursing": { publishedAt: "2025-11-15", updatedAt: "2026-12-14" },
  "supporting-a-loved-one-after-hospital": { publishedAt: "2025-08-12", updatedAt: "2026-12-14" },
  "what-families-should-know-about-aged-care": { publishedAt: "2025-09-20", updatedAt: "2026-12-14" },
  "tips-for-family-carers-avoiding-burnout": { publishedAt: "2025-07-05", updatedAt: "2026-12-14" },
};

test("sitemap includes the public services linked from navigation and service pages", () => {
  const urls = new Set(sitemap().map((entry) => new URL(entry.url).pathname));
  for (const slug of ["nursing-care", "personal-care", "assistance-with-daily-living", "overnight-support", "community-participation"]) {
    assert.ok(existsSync(`src/app/services/${slug}/page.tsx`));
    assert.ok(urls.has(`/services/${slug}`), `Missing public service: ${slug}`);
  }
});

test("every sitemap URL has a valid lastModified date", () => {
  const entries = sitemap();
  assert.equal(entries.length, 89);
  for (const entry of entries) {
    assert.ok(entry.lastModified instanceof Date, `Missing lastmod: ${entry.url}`);
    assert.ok(Number.isFinite(entry.lastModified.getTime()), `Invalid lastmod: ${entry.url}`);
  }
});

test("homepage lastmod matches the 19 December 2026 content update", () => {
  const home = sitemap().find((entry) => new URL(entry.url).pathname === "/");
  assert.ok(home?.lastModified instanceof Date);
  assert.equal(home.lastModified.toISOString().slice(0, 10), "2026-12-19");
});

test("article sitemap entries retain recorded content dates", () => {
  const articles = sitemap().filter((entry) => new URL(entry.url).pathname.startsWith("/blog/"));
  assert.ok(articles.length > 0);
  for (const entry of articles) {
    assert.ok(entry.lastModified instanceof Date);
    assert.ok(Number.isFinite(entry.lastModified.getTime()));
  }
});

test("audited articles keep publication dates and share the 14 December modification date", () => {
  const entries = sitemap();
  for (const [slug, dates] of Object.entries(AUDITED_BLOG_DATES)) {
    const post = getBlogPostBySlug(slug);
    assert.ok(post, slug);
    assert.equal(post.publishedAt, dates.publishedAt);
    assert.equal(post.updatedAt, dates.updatedAt);
    const schema = getArticleSchema({
      ...post,
      url: `https://gentlecarenursing.com.au/blog/${slug}`,
    });
    assert.deepEqual(schema["@type"], ["BlogPosting", "Article"]);
    assert.equal(schema.datePublished, dates.publishedAt);
    assert.equal(schema.dateModified, dates.updatedAt);
    const entry = entries.find((item) => new URL(item.url).pathname === `/blog/${slug}`);
    const lastModified = entry?.lastModified;
    assert.ok(lastModified instanceof Date, slug);
    assert.equal(lastModified.toISOString().slice(0, 10), dates.updatedAt);
  }
});
