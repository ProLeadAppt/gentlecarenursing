"use client";

import { useEffect, useRef, useCallback, useState } from "react";
import { beginModalSession } from "@/lib/modal-session";
import { supportsModalDialog } from "@/lib/dialog-support";
import { focusableElements } from "@/lib/enquiry-dialog";
import { X } from "lucide-react";
import { useFormModal } from "@/contexts/FormModalContext";
import { ContactForm } from "@/components/forms/ContactForm";
import { SimpleContactForm } from "@/components/forms/SimpleContactForm";
import { ReferralConcierge } from "@/components/forms/ReferralConcierge";

export function FormModal() {
  const { activeForm, enquirySurface, setEnquiryHost, closeModal, returnFocusRef, hasHomepageEnquiry } = useFormModal();
  const [retainReferralSession, setRetainReferralSession] = useState(false);
  const [retainContactSession, setRetainContactSession] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const homepageHostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !supportsModalDialog(dialog)) return;

    if (activeForm) {
      return beginModalSession({
        dialog,
        bodyStyle: document.body.style,
        focusFirst: () => {
          const closeButton = contentRef.current?.querySelector<HTMLElement>("[data-dialog-close]");
          const activePanel = contentRef.current?.querySelector<HTMLElement>(`[data-modal-form="${activeForm === "contact" && enquirySurface === "homepage" ? "homepage" : activeForm}"]`);
          const firstInput = activePanel?.querySelector<HTMLElement>("[data-form-outcome]") ?? activePanel?.querySelector<HTMLElement>(
            "input:not([type='hidden']):not(:disabled), select:not(:disabled), textarea:not(:disabled), button:not(:disabled):not([aria-label='Close enquiry form'])"
          );
          (firstInput ?? closeButton)?.focus();
        },
        requestFrame: requestAnimationFrame,
        cancelFrame: cancelAnimationFrame,
      });
    } else {
      dialog.close();

      // Return focus to the trigger element
      const trigger = returnFocusRef.current;
      returnFocusRef.current = null;
      if (typeof trigger === "function") {
        trigger();
      } else if (trigger?.isConnected && !trigger.closest("[inert]")) {
        trigger.focus();
      }
    }

  }, [activeForm, enquirySurface, returnFocusRef]);

  useEffect(() => {
    if (activeForm === "contact" && enquirySurface === "homepage") {
      setEnquiryHost(homepageHostRef.current);
      const frame = requestAnimationFrame(() => {
        homepageHostRef.current?.querySelector<HTMLElement>("input:not([type='hidden']):not(:disabled)")?.focus();
      });
      return () => {
        cancelAnimationFrame(frame);
        setEnquiryHost(null);
      };
    }
    setEnquiryHost(null);
  }, [activeForm, enquirySurface, setEnquiryHost]);

  const handleBackdropClick = useCallback(
    (e: React.MouseEvent<HTMLDialogElement>) => {
      if (contentRef.current && !contentRef.current.contains(e.target as Node)) {
        closeModal();
      }
    },
    [closeModal]
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleCancel = (e: Event) => {
      e.preventDefault();
      closeModal();
    };

    dialog.addEventListener("cancel", handleCancel);
    return () => dialog.removeEventListener("cancel", handleCancel);
  }, [closeModal]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !activeForm) return;

    const trapFocus = (event: KeyboardEvent) => {
      if (event.key !== "Tab" || !contentRef.current) return;
      const items = focusableElements(contentRef.current);
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      const current = document.activeElement;
      if (event.shiftKey && current === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && current === last) {
        event.preventDefault();
        first.focus();
      }
    };

    const keepFieldVisible = () => {
      const viewport = window.visualViewport;
      if (viewport && contentRef.current) {
        contentRef.current.style.maxHeight = `${Math.round(viewport.height)}px`;
      }
      const focused = document.activeElement;
      if (focused && "scrollIntoView" in focused && dialog.contains(focused as Node)) {
        focused.scrollIntoView({ block: "nearest", inline: "nearest" });
      }
    };

    const panel = contentRef.current;
    dialog.addEventListener("keydown", trapFocus);
    dialog.addEventListener("focusin", keepFieldVisible);
    window.visualViewport?.addEventListener("resize", keepFieldVisible);
    window.visualViewport?.addEventListener("scroll", keepFieldVisible);
    keepFieldVisible();
    return () => {
      dialog.removeEventListener("keydown", trapFocus);
      dialog.removeEventListener("focusin", keepFieldVisible);
      window.visualViewport?.removeEventListener("resize", keepFieldVisible);
      window.visualViewport?.removeEventListener("scroll", keepFieldVisible);
      if (panel) panel.style.maxHeight = "";
    };
  }, [activeForm]);

  const getHeaderContent = () => {
    if (activeForm === "contact" && enquirySurface === "homepage") {
      return {
        title: "Request Care",
        subtitle: "Tell us a little about what you need. We will discuss your enquiry with you.",
      };
    }
    switch (activeForm) {
      case "referral":
        return {
          title: "Referral Concierge",
          subtitle: "A simple, guided process for healthcare professionals and families.",
        };
      case "contact":
        return {
          title: "Get in Touch",
          subtitle: "Have a question? We're here to help you navigate your care journey.",
        };
      default:
        return { title: "", subtitle: "" };
    }
  };

  const { title, subtitle } = getHeaderContent();
  const homepageEnquiry = activeForm === "contact" && enquirySurface === "homepage";

  return (
    <dialog
      ref={dialogRef}
      // Unknown dialog elements must stay hidden even without modern CSS.
      style={{ display: activeForm ? undefined : "none" }}
      className="enquiry-dialog fixed inset-0 z-[100] m-0 h-[100dvh] w-full max-w-none max-h-none bg-transparent p-0 backdrop:bg-black/60 backdrop:backdrop-blur-md open:flex open:items-end open:justify-center sm:open:items-center"
      onClick={handleBackdropClick}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      aria-describedby="modal-subtitle"
    >
      <div
        ref={contentRef}
        className="enquiry-dialog-panel relative mx-auto flex h-[100dvh] max-h-[100dvh] w-full max-w-2xl flex-col overflow-hidden bg-card shadow-2xl sm:m-6 sm:h-auto sm:max-h-[95dvh] sm:rounded-[2.5rem] sm:border sm:border-border/60"
      >
        {/* Header */}
        <div className="flex items-start justify-between border-b border-border/40 bg-muted/20 px-5 py-5 sm:px-10 sm:py-8">
          <div>
            <h2 id="modal-title" className="font-[family-name:var(--font-serif)] text-2xl sm:text-3xl font-bold text-foreground leading-tight">
              {title}
            </h2>
            <p id="modal-subtitle" className="mt-2 text-lg text-muted-foreground">{subtitle}</p>
          </div>
          <button
            type="button"
            data-dialog-close
            onClick={closeModal}
            className="flex h-11 w-11 min-h-11 min-w-11 items-center justify-center rounded-full text-muted-foreground transition-all hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/20"
            aria-label="Close enquiry form"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 py-5 text-lg sm:px-10 sm:py-8">
          {/* Keep pending/uncertain referral state in this page session, not storage. */}
          <div data-modal-form="referral" hidden={activeForm !== "referral"}>
            {(activeForm === "referral" || retainReferralSession) && (
              <ReferralConcierge active={activeForm === "referral"} onRetainSessionChange={setRetainReferralSession} />
            )}
          </div>
          <div data-modal-form="homepage" hidden={!homepageEnquiry} ref={homepageHostRef}>
            {homepageEnquiry && hasHomepageEnquiry === false && <SimpleContactForm />}
          </div>
          <div data-modal-form="contact" hidden={activeForm !== "contact" || homepageEnquiry}>
            {(activeForm === "contact" || retainContactSession) && !homepageEnquiry && (
              <ContactForm active={activeForm === "contact"} onRetainSessionChange={setRetainContactSession} />
            )}
          </div>
        </div>
      </div>
    </dialog>
  );
}
