"use client";

import { useEffect } from "react";

const AHREFS_SRC = "https://analytics.ahrefs.com/analytics.js";
const AHREFS_KEY = "Pf16+65iySP8MBAMdzhQtw";

/**
 * Verbatim Ahrefs Web Analytics tag. The browser inserts it only when the
 * hostname is a production host, so Netlify deploy previews and localhost
 * never request the script.
 */
export const AHREFS_WEB_ANALYTICS_MARKUP =
  `<script src="${AHREFS_SRC}" data-key="${AHREFS_KEY}" async></script>`;

const PRODUCTION_HOSTS = new Set([
  "gentlecarenursing.com.au",
  "www.gentlecarenursing.com.au",
]);

export function isAhrefsProductionHost(hostname: string) {
  return PRODUCTION_HOSTS.has(hostname.toLowerCase());
}

export function ahrefsScriptForHost(hostname: string) {
  if (!isAhrefsProductionHost(hostname)) return null;
  return { src: AHREFS_SRC, async: true as const, dataKey: AHREFS_KEY };
}

export function AhrefsWebAnalytics() {
  useEffect(() => {
    const spec = ahrefsScriptForHost(window.location.hostname);
    if (!spec) return;
    if (document.querySelector(`script[src="${spec.src}"]`)) return;
    const script = document.createElement("script");
    script.src = spec.src;
    script.async = spec.async;
    script.setAttribute("data-key", spec.dataKey);
    document.head.appendChild(script);
  }, []);
  return null;
}
