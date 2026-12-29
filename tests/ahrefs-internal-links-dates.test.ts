import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { FormModalProvider } from "../src/contexts/FormModalContext";
import { getAllBlogPosts, getBlogDateModified, getRelatedPosts } from "../src/content/blog";
import { getArticleSchema } from "../src/lib/schema";
import { AREAS_SERVED } from "../src/content/areas-served";
import { getSiblingServiceRegionPages } from "../src/content/service-regions";
import { OUT_OF_AREA_REDIRECTS } from "../src/content/out-of-area-redirects";
import { isAllowedStaticPath, extractStaticPaths } from "../tools/preserve-previous-static.mjs";

const nativeRequire = createRequire(import.meta.url);
nativeRequire.extensions[".css"] = () => undefined;

const render = (child: React.ReactNode) =>
  renderToStaticMarkup(createElement(FormModalProvider, null, child));

test("blog JSON-LD dateModified falls back to publishedAt and uses git content dates", () => {
  for (const post of getAllBlogPosts()) {
    const schema = getArticleSchema({
      ...post,
      updatedAt: getBlogDateModified(post),
      url: `https://gentlecarenursing.com.au/blog/${post.slug}`,
    });
    assert.equal(schema.datePublished, post.publishedAt);
    assert.equal(schema.dateModified, post.updatedAt ?? post.publishedAt);
    assert.ok(schema.dateModified >= schema.datePublished);
  }
});

test("area pages already link each area NDIS and personal care URL", async () => {
  const areaRoute = nativeRequire("../src/app/areas/[region]/page.tsx");
  for (const area of AREAS_SERVED) {
    const html = render(await areaRoute.default({ params: Promise.resolve({ region: area.slug }) }));
    assert.ok(html.includes(`href="/services/ndis-services/${area.slug}"`), area.slug);
    assert.ok(html.includes(`href="/services/personal-care-daily-living/${area.slug}"`), area.slug);
  }
});

test("area service pages link sibling services in the same area and skip redirected URLs", async () => {
  const route = nativeRequire("../src/app/services/[service]/[region]/page.tsx");
  const redirected = new Set<string>(OUT_OF_AREA_REDIRECTS);
  for (const area of AREAS_SERVED) {
    for (const service of ["ndis-services", "personal-care-daily-living", "in-home-nursing-care", "dva-community-nursing", "complex-care-support"]) {
      const html = render(await route.default({ params: Promise.resolve({ service, region: area.slug }) }));
      assert.match(html, /Other services in this area/);
      for (const sibling of getSiblingServiceRegionPages(service, area.slug)) {
        assert.ok(html.includes(`href="${sibling.path}"`), sibling.path);
        assert.equal(redirected.has(sibling.path), false, sibling.path);
      }
    }
  }
});

test("family carer burnout article is linked from related guides and care pages", async () => {
  const aged = getRelatedPosts("what-families-should-know-about-aged-care");
  const hospital = getRelatedPosts("supporting-a-loved-one-after-hospital");
  assert.ok(aged.some((post) => post.slug === "tips-for-family-carers-avoiding-burnout"));
  assert.ok(hospital.some((post) => post.slug === "tips-for-family-carers-avoiding-burnout"));

  const blogRoute = nativeRequire("../src/app/blog/[slug]/page.tsx");
  const agedHtml = render(await blogRoute.default({ params: Promise.resolve({ slug: "what-families-should-know-about-aged-care" }) }));
  const hospitalHtml = render(await blogRoute.default({ params: Promise.resolve({ slug: "supporting-a-loved-one-after-hospital" }) }));
  assert.ok(agedHtml.includes('href="/blog/tips-for-family-carers-avoiding-burnout"'));
  assert.ok(hospitalHtml.includes('href="/blog/tips-for-family-carers-avoiding-burnout"'));
});

test("static preserve allowlist accepts hashed assets and rejects HTML or traversal", () => {
  assert.equal(isAllowedStaticPath("/_next/static/chunks/app/layout-1d7257da68bb26f8.js"), true);
  assert.equal(isAllowedStaticPath("/_next/static/css/59436ce523da6252.css"), true);
  assert.equal(isAllowedStaticPath("/blog/choosing-the-right-home-care-provider"), false);
  assert.equal(isAllowedStaticPath("/_next/static/../secret.js"), false);
  assert.deepEqual(
    extractStaticPaths('<script src="/_next/static/chunks/webpack-1590585dfa1804ae.js"></script>'),
    ["/_next/static/chunks/webpack-1590585dfa1804ae.js"]
  );
});
