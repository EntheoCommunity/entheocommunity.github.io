"use client";

import { useEffect } from "react";

/**
 * A link to one question (/faq/#assembly) opens that question. Without this a visitor lands on the closed line and has
 * to open it by hand. It runs when the page opens and whenever the part after the # changes.
 */
export default function OpenFromLink() {
  useEffect(() => {
    const open = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      const el = id ? document.getElementById(id) : null;
      if (!(el instanceof HTMLDetailsElement)) return;
      el.open = true;
      el.scrollIntoView({ block: "start" });
    };
    open();
    window.addEventListener("hashchange", open);
    return () => window.removeEventListener("hashchange", open);
  }, []);
  return null;
}
