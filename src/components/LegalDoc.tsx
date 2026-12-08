import type { ReactNode } from "react";
import Navbar from "./Navbar";
import SiteFooter from "./SiteFooter";

export type LegalSubsection = {
  id?: string;
  title: string;
  body: ReactNode;
};

export type LegalSection = {
  id?: string;
  title: string;
  body?: ReactNode;
  subsections?: LegalSubsection[];
};

type LegalDocProps = {
  eyebrow: string;
  title: string;
  effectiveDate: string;
  overview?: ReactNode;
  intro?: string;
  sections: LegalSection[];
};

const related = [
  { href: "/privacy-center", label: "Privacy Center" },
  { href: "/terms", label: "Terms of Service" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/cookies", label: "Cookies Policy" },
] as const;

export default function LegalDoc({
  eyebrow,
  title,
  effectiveDate,
  overview,
  intro,
  sections,
}: LegalDocProps) {
  return (
    <>
      <Navbar />
      <main className="flex-1 px-5 pt-28 pb-20 sm:px-8">
        <article className="mx-auto max-w-3xl">
          <p className="text-sm font-medium tracking-[0.18em] text-brand-red uppercase">
            {eyebrow}
          </p>
          <h1 className="font-display mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
            {title}
          </h1>
          <p className="mt-4 text-sm text-muted">Effective from {effectiveDate}</p>

          <div className="mt-6 flex flex-wrap gap-3 text-sm">
            {related.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-full border border-border bg-surface px-3.5 py-1.5 text-muted transition hover:border-brand-red/40 hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
          </div>

          {overview ? (
            <div className="mt-10 space-y-4 rounded-2xl border border-border bg-surface-soft/50 px-5 py-6 text-sm leading-relaxed text-muted sm:px-6 sm:text-base">
              <p className="font-display text-lg font-semibold tracking-tight text-foreground">
                Overview
              </p>
              {overview}
            </div>
          ) : null}

          {intro ? (
            <p className="mt-8 text-base leading-relaxed text-muted sm:text-lg">{intro}</p>
          ) : null}

          <nav
            aria-label="On this page"
            className="mt-10 rounded-2xl border border-border px-5 py-5 sm:px-6"
          >
            <p className="text-xs font-semibold tracking-[0.18em] text-muted uppercase">
              On this page
            </p>
            <ol className="mt-4 space-y-2 text-sm">
              {sections.map((section, index) => {
                const id = section.id ?? `section-${index + 1}`;
                return (
                  <li key={id}>
                    <a
                      href={`#${id}`}
                      className="text-muted transition hover:text-brand-red"
                    >
                      {index + 1}. {section.title}
                    </a>
                  </li>
                );
              })}
            </ol>
          </nav>

          <div className="mt-12 space-y-12">
            {sections.map((section, index) => {
              const id = section.id ?? `section-${index + 1}`;
              return (
                <section key={id} id={id} className="scroll-mt-24">
                  <h2 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
                    {index + 1}. {section.title}
                  </h2>
                  {section.body ? (
                    <div className="mt-4 space-y-3 text-sm leading-relaxed text-muted sm:text-base">
                      {section.body}
                    </div>
                  ) : null}
                  {section.subsections?.map((sub, subIndex) => {
                    const subId =
                      sub.id ?? `${id}-${subIndex + 1}`;
                    return (
                      <div key={subId} id={subId} className="mt-8 scroll-mt-24">
                        <h3 className="font-display text-lg font-semibold tracking-tight text-foreground sm:text-xl">
                          {index + 1}.{subIndex + 1} {sub.title}
                        </h3>
                        <div className="mt-3 space-y-3 text-sm leading-relaxed text-muted sm:text-base">
                          {sub.body}
                        </div>
                      </div>
                    );
                  })}
                </section>
              );
            })}
          </div>

          <div className="mt-14 rounded-2xl border border-border bg-surface-soft/60 px-5 py-5 sm:px-6">
            <p className="text-xs font-semibold tracking-[0.18em] text-muted uppercase">
              Company agreements
            </p>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Using Flynk Up means you accept our Terms of Service, Privacy Policy,
              and Cookies Policy. Visit the Privacy Center for a plain-language map
              of all privacy materials.
            </p>
            <div className="mt-4 flex flex-wrap gap-4 text-sm font-medium">
              {related.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-brand-red underline-offset-4 hover:underline"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
