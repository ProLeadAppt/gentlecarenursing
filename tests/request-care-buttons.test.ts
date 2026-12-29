import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { FormModalProvider } from "../src/contexts/FormModalContext";
import { PathnameContext } from "next/dist/shared/lib/hooks-client-context.shared-runtime";
import { Header } from "../src/components/layout/Header";
import { Footer } from "../src/components/layout/Footer";
import { MobileCta } from "../src/components/layout/MobileCta";
import { CTA_LINKS } from "../src/lib/constants";
import { enquiryDialogKind, REQUEST_CARE_FALLBACK_HREF } from "../src/lib/enquiry-dialog";

function anchors(markup: string) {
  return [...markup.matchAll(/<a\b([^>]*)>(.*?)<\/a>/g)].map((m) => ({
    href: m[1].match(/href="([^"]*)"/)?.[1] ?? "",
    label: m[2].replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim(),
  }));
}

function render(element: ReturnType<typeof createElement>) {
  return renderToStaticMarkup(createElement(FormModalProvider, null, element));
}

test("desktop header and mobile menu Request Care controls render enquiry fallback links", () => {
  const links = anchors(render(createElement(PathnameContext.Provider, { value: "/" }, createElement(Header)))).filter((a) => a.label === "Request Care");
  assert.equal(links.length, 2);
  for (const link of links) {
    assert.equal(link.href, "/#get-in-touch");
    assert.equal(enquiryDialogKind(link.href, link.label), "homepage");
  }
});

test("footer Request care renders an enquiry fallback link and keeps contact links", () => {
  const links = anchors(render(createElement(Footer)));
  const request = links.filter((a) => a.label.toLowerCase() === "request care");
  assert.equal(request.length, 1);
  assert.equal(request[0].href, "/#get-in-touch");
  assert.equal(enquiryDialogKind(request[0].href, request[0].label), "homepage");
  assert.ok(links.some((a) => a.label === "Contact Us" && a.href === "/contact"));
});

test("mobile sticky Request Care is an enquiry fallback link", () => {
  const links = anchors(render(createElement(MobileCta)));
  const request = links.find((a) => a.label === "Request Care");
  assert.ok(request);
  assert.equal(request.href, "/#get-in-touch");
  assert.equal(enquiryDialogKind(request.href, request.label), "homepage");
  assert.ok(links.some((a) => a.href === "tel:+611300004267"));
});

test("referral links and separate contact controls keep their own destinations", () => {
  assert.deepEqual(CTA_LINKS.makeReferral, { href: "/referral", label: "Make a Referral" });
  assert.equal(enquiryDialogKind("/referral", "Make a Referral"), null);
  const homepage = readFileSync("src/components/sections/HomePageContent.tsx", "utf8");
  assert.match(homepage, /const REFERRAL_CTA = \{ href: "\/referral", label: "Make a Referral" \}/);
  assert.match(homepage, /id="get-in-touch"/);
  assert.equal(REQUEST_CARE_FALLBACK_HREF, "/#get-in-touch");
  const nav = readFileSync("src/components/layout/Nav.tsx", "utf8");
  assert.match(nav, /openModal\("referral", "desktop_navigation"\)/);
  assert.match(nav, /openModal\("referral", "mobile_navigation", mobileToggleRef.current\)/);
  const context = readFileSync("src/contexts/FormModalContext.tsx", "utf8");
  assert.match(context, /openModal\("contact", "mobile_navigation", mobileToggle, kind\)/);
  assert.match(context, /"desktop_navigation"/);
});

test("pages without the homepage form render the same enquiry form in the dialog", () => {
  const modal = readFileSync("src/components/ui/FormModal.tsx", "utf8");
  const homepageForm = readFileSync("src/components/forms/HomepageEnquiryForm.tsx", "utf8");
  assert.match(homepageForm, /return registerHomepageEnquiry\?\.\(\);/);
  assert.match(modal, /homepageEnquiry && hasHomepageEnquiry === false && <SimpleContactForm \/>/);
  assert.match(modal, /title: "Get in Touch"/);
  assert.match(modal, /role="dialog"/);
  assert.match(modal, /aria-modal="true"/);
  const trigger = readFileSync("src/components/ui/FormModalTrigger.tsx", "utf8");
  assert.match(trigger, /openModal\("contact", analyticsLocation, event.currentTarget, "homepage"\)/);
  assert.match(trigger, /openModal\(formType, analyticsLocation\)/);
});
