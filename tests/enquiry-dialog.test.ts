import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { enquiryDialogKind } from "../src/lib/enquiry-dialog";

test("Request Care links to the enquiry form or #get-in-touch open the dialog", () => {
  assert.equal(enquiryDialogKind("https://gentlecarenursing.com.au/#get-in-touch", "Request Care"), "homepage");
  assert.equal(enquiryDialogKind("/#get-in-touch", "Request Care"), "homepage");
  assert.equal(enquiryDialogKind("/referral", "Request Care"), "homepage");
  assert.equal(enquiryDialogKind("/contact", "Request Care in Inner West"), "homepage");
  assert.equal(enquiryDialogKind("/#get-in-touch", "Request care"), "homepage");
});

test("Make a Referral and unrelated links stay on their existing destinations", () => {
  assert.equal(enquiryDialogKind("/referral", "Make a Referral"), null);
  assert.equal(enquiryDialogKind("/referral", "Referral form"), null);
  assert.equal(enquiryDialogKind("/areas", "Request Care"), null);
  assert.equal(enquiryDialogKind("#get-in-touch", "Send an enquiry"), null);
  assert.equal(enquiryDialogKind("/contact", "Get in Touch"), null);
  assert.equal(enquiryDialogKind("/contact", "Contact Us"), null);
  assert.equal(enquiryDialogKind("/referral", "Explore Request Care / Referral"), null);
});

test("homepage Request Care stays a real #get-in-touch link and the page keeps one enquiry form", () => {
  const homepage = readFileSync("src/components/sections/HomePageContent.tsx", "utf8");
  const form = readFileSync("src/components/forms/HomepageEnquiryForm.tsx", "utf8");
  const modal = readFileSync("src/components/ui/FormModal.tsx", "utf8");
  const context = readFileSync("src/contexts/FormModalContext.tsx", "utf8");
  assert.match(homepage, /href=\{REQUEST_CARE_CTA.href\}/);
  assert.match(homepage, /const REQUEST_CARE_CTA = \{ href: "#get-in-touch"/);
  assert.match(homepage, /const REFERRAL_CTA = \{ href: "\/referral"/);
  assert.match(homepage, /<HomepageEnquiryForm \/>/);
  assert.match(homepage, /id="get-in-touch"/);
  assert.match(form, /createPortal\(<SimpleContactForm \/>/);
  assert.equal((form.match(/<SimpleContactForm \/>/g) ?? []).length, 2);
  assert.match(form, /enquiryHost \?\? pageHost/);
  assert.match(modal, /role="dialog"/);
  assert.match(modal, /aria-modal="true"/);
  assert.match(modal, /aria-labelledby="modal-title"/);
  assert.match(modal, /aria-label="Close enquiry form"/);
  assert.match(modal, /min-h-11 min-w-11/);
  assert.match(modal, /100dvh/);
  assert.match(modal, /visualViewport/);
  assert.match(modal, /scrollIntoView/);
  assert.match(modal, /event.key !== "Tab"/);
  assert.match(modal, /trigger.focus\(\)/);
  assert.match(modal, /data-modal-form="homepage"/);
  assert.match(context, /enquiryDialogKind/);
  assert.match(context, /event.preventDefault\(\)/);
  assert.doesNotMatch(readFileSync("src/components/forms/SimpleContactForm.tsx", "utf8"), /name="referral"|Referral/);
});

test("the enquiry dialog keeps one submit path and returns focus on close", () => {
  const modal = readFileSync("src/components/ui/FormModal.tsx", "utf8");
  const form = readFileSync("src/components/forms/SimpleContactForm.tsx", "utf8");
  assert.equal((form.match(/await submitWebsiteForm/g) ?? []).length, 1);
  assert.match(modal, /homepageEnquiry/);
  assert.match(modal, /!homepageEnquiry/);
  assert.match(modal, /setEnquiryHost\(homepageHostRef.current\)/);
  assert.match(modal, /returnFocusRef.current = null/);
  assert.match(readFileSync("src/lib/modal-session.ts", "utf8"), /bodyStyle.overflow = "hidden"/);
});
