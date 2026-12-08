"use client";

import { useEffect } from "react";
import { scrollToHash } from "@/lib/navigation";

/** Scrolls to `#hash` on first load and when the hash changes on the home page. */
export default function HashScroll() {
  useEffect(() => {
    const apply = (behavior: ScrollBehavior) => {
      if (window.location.hash) {
        // Wait a frame so layout/fonts settle before scrolling.
        window.requestAnimationFrame(() => scrollToHash(window.location.hash, behavior));
      }
    };

    apply("auto");

    const onHashChange = () => apply("smooth");
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  return null;
}
