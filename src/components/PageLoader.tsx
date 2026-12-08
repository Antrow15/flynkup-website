"use client";

import { useEffect, useState } from "react";
import BrandLogo from "./BrandLogo";

export default function PageLoader() {
  const [visible, setVisible] = useState(true);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const finish = () => {
      setExiting(true);
      window.setTimeout(() => setVisible(false), 420);
    };

    if (document.readyState === "complete") {
      const t = window.setTimeout(finish, 280);
      return () => window.clearTimeout(t);
    }

    window.addEventListener("load", finish, { once: true });
    const fallback = window.setTimeout(finish, 1800);
    return () => {
      window.removeEventListener("load", finish);
      window.clearTimeout(fallback);
    };
  }, []);

  useEffect(() => {
    const onNavigate = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest("a");
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("http")) {
        return;
      }
      if (anchor.target === "_blank" || event.metaKey || event.ctrlKey || event.shiftKey) {
        return;
      }

      setVisible(true);
      setExiting(false);
    };

    document.addEventListener("click", onNavigate);
    return () => document.removeEventListener("click", onNavigate);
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
