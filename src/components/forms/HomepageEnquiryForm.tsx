"use client";

import { useState } from "react";
import { createPortal } from "react-dom";
import { SimpleContactForm } from "@/components/forms/SimpleContactForm";
import { useOptionalFormModal } from "@/contexts/FormModalContext";

/** One homepage enquiry form. It stays in the page without JavaScript, and moves into the dialog when Request Care opens it. */
export function HomepageEnquiryForm() {
  const enquiryHost = useOptionalFormModal()?.enquiryHost ?? null;
  const [pageHost, setPageHost] = useState<HTMLDivElement | null>(null);
  const target = enquiryHost ?? pageHost;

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
