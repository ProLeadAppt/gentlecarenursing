/** Request Care links that should open the enquiry dialog when JavaScript can. */
export const REQUEST_CARE_FALLBACK_HREF = "/#get-in-touch";

export function enquiryDialogKind(href: string, label: string): "homepage" | "contact" | null {
  const text = label.replace(/\s+/g, " ").trim();
  if (!/^Request Care\b/i.test(text)) return null;

  let url: URL;
  try {
    url = new URL(href, "https://gentlecarenursing.com.au");
  } catch {
    return null;
  }

  if (url.hash === "#get-in-touch") return "homepage";
  if (url.pathname === "/referral" || url.pathname === "/contact") return "homepage";
  return null;
}

export function focusableElements(root: ParentNode): HTMLElement[] {
  return [...root.querySelectorAll<HTMLElement>(
    "a[href], button:not([disabled]), input:not([disabled]):not([type='hidden']), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex='-1'])",
  )].filter((element) => !element.hasAttribute("disabled") && element.getAttribute("aria-hidden") !== "true");
}
