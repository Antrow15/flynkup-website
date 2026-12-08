"use client";

import { useEffect, useState } from "react";
import BrandLogo from "./BrandLogo";
import { isInPageHashLink } from "@/lib/navigation";

export default function PageLoader() {
  const [visible, setVisible] = useState(true);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    let exitTimer = 0;

    const finish = () => {
      setExiting(true);
      exitTimer = window.setTimeout(() => setVisible(false), 420);
    };

    if (document.readyState === "complete") {
      const t = window.setTimeout(finish, 280);
      return () => {
        window.clearTimeout(t);
        window.clearTimeout(exitTimer);
      };
    }

    window.addEventListener("load", finish, { once: true });
    const fallback = window.setTimeout(finish, 1800);
    return () => {
      window.removeEventListener("load", finish);
      window.clearTimeout(fallback);
      window.clearTimeout(exitTimer);
    };
  }, []);

  useEffect(() => {
    const hide = () => {
      setExiting(true);
      window.setTimeout(() => setVisible(false), 280);
    };

    const onNavigate = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest("a");
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (
        !href ||
        href.startsWith("mailto:") ||
        href.startsWith("tel:") ||
        href.startsWith("http://") ||
        href.startsWith("https://") ||
        isInPageHashLink(href)
      ) {
        return;
      }
      if (anchor.target === "_blank" || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return;
      }

      try {
        const next = new URL(href, window.location.href);
        const current = new URL(window.location.href);
        if (next.pathname === current.pathname && next.search === current.search) {
          return;
        }
      } catch {
        /* continue */
      }

      setVisible(true);
      setExiting(false);
    };

    window.addEventListener("pageshow", hide);
    window.addEventListener("popstate", hide);
    document.addEventListener("click", onNavigate);
    return () => {
      window.removeEventListener("pageshow", hide);
      window.removeEventListener("popstate", hide);
      document.removeEventListener("click", onNavigate);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`page-loader fixed inset-0 z-[100] flex items-center justify-center bg-background ${
        exiting ? "page-loader-exit" : ""
      }`}
      aria-live="polite"
      aria-busy="true"
      role="status"
    >
      <div className="flex flex-col items-center gap-5">
        <BrandLogo variant="icon" className="page-loader-logo h-14 w-14" alt="" />
        <div className="page-loader-bar h-1 w-28 overflow-hidden rounded-full bg-border">
          <span className="page-loader-bar-fill block h-full w-1/2 rounded-full bg-brand-red" />
        </div>
        <p className="text-xs font-medium tracking-[0.22em] text-muted uppercase">
          Loading
        </p>
      </div>
    </div>
  );
}
