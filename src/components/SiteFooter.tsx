import BrandLogo from "./BrandLogo";
import { siteConfig } from "@/lib/site";

const productLinks = [
  { href: "/#features", label: "Features" },
  { href: "/#how-it-works", label: "How it works" },
  { href: "/#faq", label: "FAQ" },
  { href: "/#contact", label: "Contact" },
] as const;

const companyLinks = [
  { href: "/#about", label: "About" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms & Conditions" },
  { href: `mailto:${siteConfig.email}`, label: siteConfig.email },
] as const;

export default function SiteFooter() {
  return (
    <footer className="border-t border-border px-5 py-12 sm:px-8">
      <div className="mx-auto grid max-w-6xl gap-10 sm:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <BrandLogo variant="icon" className="h-9 w-9" alt="" />
            <div>
              <p className="font-display text-base font-semibold tracking-tight">
                {siteConfig.name}
              </p>
              <p className="text-sm text-muted">{siteConfig.tagline}</p>
            </div>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
            {siteConfig.companyBlurb}
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold tracking-[0.18em] text-muted uppercase">
            Product
          </p>
          <nav className="mt-4 flex flex-col gap-2.5 text-sm" aria-label="Product">
            {productLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-muted transition hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div>
          <p className="text-xs font-semibold tracking-[0.18em] text-muted uppercase">
            Company
          </p>
          <nav className="mt-4 flex flex-col gap-2.5 text-sm" aria-label="Company">
            {companyLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-muted transition hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-6xl flex-col gap-3 border-t border-border pt-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {siteConfig.legalName}. All rights reserved.
        </p>
        <div className="flex flex-wrap gap-4">
          <a href="/privacy" className="transition hover:text-foreground">
            Privacy
          </a>
          <a href="/terms" className="transition hover:text-foreground">
            Terms
          </a>
          <a
            href={`mailto:${siteConfig.email}`}
            className="transition hover:text-foreground"
          >
            {siteConfig.email}
          </a>
        </div>
      </div>
    </footer>
  );
}
