import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  AHREFS_WEB_ANALYTICS_MARKUP,
  ahrefsScriptForHost,
  isAhrefsProductionHost,
} from "../src/components/analytics/AhrefsWebAnalytics";

const VERBATIM =
  '<script src="https://analytics.ahrefs.com/analytics.js" data-key="Pf16+65iySP8MBAMdzhQtw" async></script>';

test("Ahrefs Web Analytics uses the verbatim production script", () => {
  assert.equal(AHREFS_WEB_ANALYTICS_MARKUP, VERBATIM);
  const source = readFileSync("src/components/analytics/AhrefsWebAnalytics.tsx", "utf8");
  assert.match(source, /script\.setAttribute\("data-key", spec\.dataKey\)/);
  assert.match(source, /script\.async = spec\.async/);
  const layout = readFileSync("src/app/layout.tsx", "utf8");
  assert.match(layout, /<AhrefsWebAnalytics \/>/);
  assert.ok(layout.includes("https://www.googletagmanager.com/gtag/js?id=${gaId}"));
  const csp = readFileSync("netlify.toml", "utf8");
  assert.match(csp, /script-src[^"]*https:\/\/analytics\.ahrefs\.com/);
  assert.match(csp, /connect-src[^"]*https:\/\/analytics\.ahrefs\.com/);
});

test("Ahrefs loads only on the two production hosts", () => {
  assert.equal(isAhrefsProductionHost("gentlecarenursing.com.au"), true);
  assert.equal(isAhrefsProductionHost("www.gentlecarenursing.com.au"), true);
  assert.equal(isAhrefsProductionHost("WWW.GentleCareNursing.com.au"), true);
  for (const host of [
    "localhost",
    "127.0.0.1",
    "deploy-preview-94--gentlecarenursing.netlify.app",
    "gentlecarenursing.netlify.app",
    "",
  ]) {
    assert.equal(isAhrefsProductionHost(host), false, host);
    assert.equal(ahrefsScriptForHost(host), null, host);
  }
  assert.deepEqual(ahrefsScriptForHost("gentlecarenursing.com.au"), {
    src: "https://analytics.ahrefs.com/analytics.js",
    async: true,
    dataKey: "Pf16+65iySP8MBAMdzhQtw",
  });
  assert.deepEqual(ahrefsScriptForHost("www.gentlecarenursing.com.au"), {
    src: "https://analytics.ahrefs.com/analytics.js",
    async: true,
    dataKey: "Pf16+65iySP8MBAMdzhQtw",
  });
});
