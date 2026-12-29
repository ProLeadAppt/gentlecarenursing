import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { getSuburbBySlug } from "../src/content/suburbs";
import { localContextChanges as changes } from "./helpers/local-context-review";

test("four local paragraphs match the reviewed copy exactly", () => {
  for (const {slug,after} of changes) {
    if (slug === "parramatta") {
      assert.equal(getSuburbBySlug(slug), undefined);
      continue;
    }
    assert.equal(getSuburbBySlug(slug)?.localContext,after);
  }
});
test("the four reviewed paragraphs remain unique in suburb data", () => {
  const source = readFileSync("src/content/suburbs.ts", "utf8");
  for (const {slug, after} of changes) {
    if (slug === "parramatta") {
      assert.equal(source.includes(after), false);
      continue;
    }
    assert.equal(source.split(after).length - 1, 1);
  }
});
test("local context avoids provider partnerships and guaranteed access", () => {
  for (const {after} of changes) assert.doesNotMatch(after, /we partner|priority referral service|guaranteed|within 24 hours|no waitlist/i);
  assert.match(getSuburbBySlug("strathfield")!.localContext, /in North Strathfield, not in Strathfield/);
  assert.match(getSuburbBySlug("concord")!.localContext, /does not imply a partnership/);
  assert.equal(getSuburbBySlug("parramatta"), undefined);
});
