import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import originals from "./fixtures/hidden-navigation-original.json";
const requestCareChanges: Record<string, { before: string; after: string }[]> = {
  "src/components/layout/Nav.tsx": [
    {
      "before": "import { SITE, CTA_LINKS } from \"@/lib/constants\";\nimport { useFormModal } from \"@/contexts/FormModalContext\";\nimport type { NavItem } from \"@/types\";\n\n",
      "after": "import { SITE, CTA_LINKS } from \"@/lib/constants\";\nimport { useFormModal } from \"@/contexts/FormModalContext\";\nimport { REQUEST_CARE_FALLBACK_HREF } from \"@/lib/enquiry-dialog\";\nimport type { NavItem } from \"@/types\";\n\n"
    },
    {
      "before": "        {cta && (\n          <Button \n            href={cta.label === CTA_LINKS.requestCare.label || cta.label === CTA_LINKS.makeReferral.label ? undefined : cta.href} \n            size=\"sm\" \n            variant=\"secondary\"\n            onClick={\n              cta.label === CTA_LINKS.requestCare.label \n                ? () => openModal(\"contact\", \"desktop_navigation\")\n                : cta.label === CTA_LINKS.makeReferral.label \n                ? () => openModal(\"referral\", \"desktop_navigation\")\n",
      "after": "        {cta && (\n          <Button \n            href={cta.label === CTA_LINKS.requestCare.label ? REQUEST_CARE_FALLBACK_HREF : cta.label === CTA_LINKS.makeReferral.label ? undefined : cta.href} \n            size=\"sm\" \n            variant=\"secondary\"\n            onClick={\n              cta.label === CTA_LINKS.requestCare.label \n                ? undefined\n                : cta.label === CTA_LINKS.makeReferral.label \n                ? () => openModal(\"referral\", \"desktop_navigation\")\n"
    },
    {
      "before": "      <div\n        id={mobilePanelId}\n        className={cn(\n          \"fixed inset-x-0 top-[64px] z-40 overflow-y-auto border-t border-border/40 bg-white transition-all duration-200 xl:hidden\",\n",
      "after": "      <div\n        id={mobilePanelId}\n        data-mobile-navigation\n        className={cn(\n          \"fixed inset-x-0 top-[64px] z-40 overflow-y-auto border-t border-border/40 bg-white transition-all duration-200 xl:hidden\",\n"
    },
    {
      "before": "            {cta && (\n              <Button\n                href={cta.label === CTA_LINKS.requestCare.label || cta.label === CTA_LINKS.makeReferral.label ? undefined : cta.href}\n                size=\"md\"\n                className=\"w-full\"\n                onClick={() => {\n                  closeMobile();\n                  if (cta.label === CTA_LINKS.requestCare.label) openModal(\"contact\", \"mobile_navigation\", mobileToggleRef.current);\n                  else if (cta.label === CTA_LINKS.makeReferral.label) openModal(\"referral\", \"mobile_navigation\", mobileToggleRef.current);\n                }}\n",
      "after": "            {cta && (\n              <Button\n                href={cta.label === CTA_LINKS.requestCare.label ? REQUEST_CARE_FALLBACK_HREF : cta.label === CTA_LINKS.makeReferral.label ? undefined : cta.href}\n                size=\"md\"\n                className=\"w-full\"\n                onClick={() => {\n                  closeMobile();\n                  if (cta.label === CTA_LINKS.requestCare.label) return;\n                  else if (cta.label === CTA_LINKS.makeReferral.label) openModal(\"referral\", \"mobile_navigation\", mobileToggleRef.current);\n                }}\n"
    }
  ],
  "src/components/layout/MobileCta.tsx": [
    {
      "before": "import { Phone } from \"lucide-react\";\nimport { SITE } from \"@/lib/constants\";\nimport { useFormModal } from \"@/contexts/FormModalContext\";\nimport { cn } from \"@/lib/utils\";\n\nexport function MobileCta() {\n  const [visible, setVisible] = useState(false);\n  const { openModal } = useFormModal();\n  const lastScrollY = useRef(0);\n\n",
      "after": "import { Phone } from \"lucide-react\";\nimport { SITE } from \"@/lib/constants\";\nimport { REQUEST_CARE_FALLBACK_HREF } from \"@/lib/enquiry-dialog\";\nimport { cn } from \"@/lib/utils\";\n\nexport function MobileCta() {\n  const [visible, setVisible] = useState(false);\n  const lastScrollY = useRef(0);\n\n"
    },
    {
      "before": "          </a>\n        )}\n        <button\n          type=\"button\"\n          onClick={() => openModal(\"contact\", \"mobile_sticky_cta\")}\n          data-analytics-action=\"request_care\"\n          data-analytics-location=\"mobile_sticky_cta\"\n",
      "after": "          </a>\n        )}\n        <a\n          href={REQUEST_CARE_FALLBACK_HREF}\n          data-analytics-action=\"request_care\"\n          data-analytics-location=\"mobile_sticky_cta\"\n"
    },
    {
      "before": "        >\n          Request Care\n        </button>\n      </div>\n    </div>\n",
      "after": "        >\n          Request Care\n        </a>\n      </div>\n    </div>\n"
    }
  ]
};
function restoreBeforeRequestCareChange(path: string, source: string) {
  for (const change of requestCareChanges[path]) {
    assert.ok(source.includes(change.after), path);
    source = source.replace(change.after, () => change.before);
  }
  return source;
}
const paths = ["src/components/layout/Nav.tsx", "src/components/layout/MobileCta.tsx"] as const;
const hashes: Record<string, string> = {
  "src/components/layout/Nav.tsx": "29ef98bd60d93ce3312646e33bb9ad1228891edeb94ea39512072746ae9f9feb",
  "src/components/layout/MobileCta.tsx": "82c08204cfbac6757383c4953822d8c36a4d6bac16bfd532fdf9006d35851023"
};
for (const path of paths) test(`${path}: original source fixture is authentic`, () => {
  assert.equal(createHash("sha256").update(originals[path]).digest("hex"), hashes[path]);
});
test("navigation source reconstructs exactly by removing three hidden fallbacks and the breakpoint correction", () => {
  let source = restoreBeforeRequestCareChange(paths[0], readFileSync(paths[0], "utf8"));
  for (const name of ["open", "mobileOpen", "mobileServicesOpen"]) {
    const indent = name === "mobileServicesOpen" ? "                    " : "        ";
    const added = `${indent}hidden={!${name}}\n${indent}style={{ display: ${name} ? undefined : "none" }}\n`;
    assert.equal(source.split(added).length, 2, name);
    source = source.replace(added, "");
  }
  assert.equal(source.split('(min-width: 80rem)').length, 2);
  source = source.replace('(min-width: 80rem)', '(min-width: 1280px)');
  assert.equal(source, originals[paths[0]]);
});
test("mobile care source reconstructs exactly by removing only native/unlayered hiding", () => {
  let source = restoreBeforeRequestCareChange(paths[1], readFileSync(paths[1], "utf8"));
  const added = '      hidden={!visible}\n      style={{ display: visible ? undefined : "none", paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}';
  assert.equal(source.split(added).length, 2);
  source = source.replace(added, '      style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}');
  assert.equal(source, originals[paths[1]]);
});
test("navigation media query matches the installed Tailwind xl breakpoint", () => {
  const source = readFileSync(paths[0], "utf8");
  assert.match(source, /window.matchMedia\("\(min-width: 80rem\)"\)/);
  assert.match(readFileSync("node_modules/tailwindcss/theme.css", "utf8"), /--breakpoint-xl:\s*80rem/);
  assert.doesNotMatch(readFileSync("src/app/globals.css", "utf8"), /--breakpoint-xl\s*:/);
  assert.doesNotMatch(source, /min-width: 1280px/);
});
test("closed navigation is independent of native inert or framework CSS", () => {
  const source = readFileSync(paths[0], "utf8");
  for (const name of ["open", "mobileOpen", "mobileServicesOpen"]) {
    assert.ok(source.includes(`hidden={!${name}}`));
    assert.ok(source.includes(`style={{ display: ${name} ? undefined : "none" }}`));
    assert.ok(source.includes(`inert={!${name}}`));
  }
});
test("mobile care hiding retains safe-area spacing, destinations and visibility thresholds", () => {
  const source = readFileSync(paths[1], "utf8");
  assert.match(source, /hidden=\{!visible\}/);
  assert.match(source, /display: visible \? undefined : "none"/);
  assert.match(source, /paddingBottom: "max\(0.75rem, env\(safe-area-inset-bottom\)\)"/);
  assert.match(source, /currentY > 500/); assert.match(source, /document.body.offsetHeight - 200/);
  assert.match(source, /setVisible\(pastHero && scrollingUp && !nearBottom\)/);
  assert.match(source, /href=\{REQUEST_CARE_FALLBACK_HREF\}/);
  assert.match(source, /href=\{SITE.phoneHref\}/);
});
