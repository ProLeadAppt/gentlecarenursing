"use client";

import {
  createContext,
  useContext,
  useState,
  useRef,
  type RefObject,
  useCallback,
  useEffect,
  type ReactNode,
} from "react";
import { dispatchAnalyticsEvent, getLinkAnalyticsEvent } from "@/lib/analytics";
import { supportsModalDialog } from "@/lib/dialog-support";
import { enquiryDialogKind } from "@/lib/enquiry-dialog";

export type FormModalType = "referral" | "contact" | null;
export type EnquirySurface = "homepage" | "contact";
type ReturnFocus = HTMLElement | (() => void);

interface FormModalContextValue {
  activeForm: FormModalType;
  enquirySurface: EnquirySurface;
  enquiryHost: HTMLElement | null;
  setEnquiryHost: (host: HTMLElement | null) => void;
  hasHomepageEnquiry?: boolean;
  registerHomepageEnquiry?: () => () => void;
  openModal: (type: "referral" | "contact", ctaLocation?: string, returnFocus?: ReturnFocus | null, surface?: EnquirySurface) => void;
  returnFocusRef: RefObject<ReturnFocus | null>;
  closeModal: () => void;
}

const FormModalContext = createContext<FormModalContextValue | null>(null);

export function FormModalProvider({ children }: { children: ReactNode }) {
  const [activeForm, setActiveForm] = useState<FormModalType>(null);
  const [enquirySurface, setEnquirySurface] = useState<EnquirySurface>("contact");
  const [enquiryHost, setEnquiryHost] = useState<HTMLElement | null>(null);
  const [homepageEnquiryCount, setHomepageEnquiryCount] = useState(0);
  const returnFocusRef = useRef<ReturnFocus | null>(null);

  const registerHomepageEnquiry = useCallback(() => {
    setHomepageEnquiryCount((count) => count + 1);
    return () => setHomepageEnquiryCount((count) => count - 1);
  }, []);

  const openModal = useCallback((type: "referral" | "contact", ctaLocation?: string, returnFocus?: ReturnFocus | null, surface: EnquirySurface = "contact") => {
    // Only an explicit modal request may navigate to the existing full form.
    if (!supportsModalDialog(document.createElement("dialog"))) {
      window.location.assign(type === "referral" ? "/referral" : "/contact");
      return;
    }

    // Capture before a trigger is hidden or removed by the same React update.
    returnFocusRef.current = returnFocus ?? (document.activeElement instanceof HTMLElement ? document.activeElement : null);
    dispatchAnalyticsEvent("form_open", {
      form_type: type,
      cta_location: ctaLocation,
    });
    setEnquirySurface(type === "contact" ? surface : "contact");
    setActiveForm(type);
  }, []);

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;

      const interactive = target.closest<HTMLElement>(
        "a[href], [data-analytics-action]"
      );
      if (!interactive) return;

      if (interactive instanceof HTMLAnchorElement) {
        const kind = enquiryDialogKind(interactive.href, interactive.textContent ?? "");
        if (kind && supportsModalDialog(document.createElement("dialog"))) {
          event.preventDefault();
          const analyticsEvent = getLinkAnalyticsEvent(
            interactive.href,
            interactive.dataset.analyticsAction
          );
          if (analyticsEvent) {
            dispatchAnalyticsEvent(analyticsEvent.eventName, {
              ...analyticsEvent.parameters,
              cta_location: interactive.dataset.analyticsLocation,
            });
          }
          const header = interactive.closest("header");
          if (header && kind === "homepage") {
            const mobilePanel = interactive.closest<HTMLElement>("[data-mobile-navigation]");
            const mobileToggle = mobilePanel?.id
              ? [...header.querySelectorAll<HTMLElement>("button[aria-controls]")].find(
                  (button) => button.getAttribute("aria-controls") === mobilePanel.id
                )
              : undefined;
            if (mobileToggle) {
              openModal("contact", "mobile_navigation", mobileToggle, kind);
              return;
            }
            openModal("contact", interactive.dataset.analyticsLocation ?? "desktop_navigation", interactive, kind);
            return;
          }
          openModal("contact", interactive.dataset.analyticsLocation, interactive, kind);
          return;
        }
      }

      const href =
        interactive instanceof HTMLAnchorElement ? interactive.href : "";
      const analyticsEvent = getLinkAnalyticsEvent(
        href,
        interactive.dataset.analyticsAction
      );
      if (!analyticsEvent) return;

      dispatchAnalyticsEvent(analyticsEvent.eventName, {
        ...analyticsEvent.parameters,
        cta_location: interactive.dataset.analyticsLocation,
      });
    };

    document.addEventListener("click", handleClick, true);
    return () => {
      document.removeEventListener("click", handleClick, true);
    };
  }, [openModal]);

  const closeModal = useCallback(() => {
    setActiveForm(null);
    setEnquiryHost(null);
  }, []);

  return (
    <FormModalContext.Provider value={{ activeForm, enquirySurface, enquiryHost, setEnquiryHost, hasHomepageEnquiry: homepageEnquiryCount > 0, registerHomepageEnquiry, openModal, closeModal, returnFocusRef }}>
      {children}
    </FormModalContext.Provider>
  );
}

export function useFormModal() {
  const ctx = useContext(FormModalContext);
  if (!ctx) throw new Error("useFormModal must be used inside FormModalProvider");
  return ctx;
}

export function useOptionalFormModal() {
  return useContext(FormModalContext);
}
