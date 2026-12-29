"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { SimpleContactForm } from "@/components/forms/SimpleContactForm";
import { useOptionalFormModal } from "@/contexts/FormModalContext";

/** One homepage enquiry form. It stays in the page without JavaScript, and moves into the dialog when Request Care opens it. */
export function HomepageEnquiryForm() {
  const modal = useOptionalFormModal();
  const enquiryHost = modal?.enquiryHost ?? null;
  const registerHomepageEnquiry = modal?.registerHomepageEnquiry;

  useEffect(() => {
    return registerHomepageEnquiry?.();
  }, [registerHomepageEnquiry]);
  const [pageHost, setPageHost] = useState<HTMLDivElement | null>(null);
  const target = enquiryHost ?? pageHost;

  useEffect(() => {
    if (!enquiryHost) return;
    enquiryHost.querySelector<HTMLElement>("input:not([type='hidden']):not(:disabled)")?.focus();
  }, [enquiryHost]);

  return (
    <>
      {!target && (
        <div className="premium-form-shell">
          <SimpleContactForm />
        </div>
      )}
      <div
        ref={setPageHost}
        className="premium-form-shell"
        hidden={!target || Boolean(enquiryHost)}
        inert={enquiryHost ? true : undefined}
      />
      {target ? createPortal(<SimpleContactForm />, target) : null}
    </>
  );
}
