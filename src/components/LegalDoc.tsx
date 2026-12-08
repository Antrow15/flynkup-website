import type { ReactNode } from "react";
import Navbar from "./Navbar";
import SiteFooter from "./SiteFooter";

type Section = {
  title: string;
  body: ReactNode;
};

type LegalDocProps = {
  eyebrow: string;
  title: string;
  effectiveDate: string;
  intro: string;
  sections: Section[];
};

export default function LegalDoc({
  eyebrow,
  title,
  effectiveDate,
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
          <p className="mt-4 text-sm text-muted">Effective date: {effectiveDate}</p>
          <p className="mt-8 text-base leading-relaxed text-muted sm:text-lg">{intro}</p>

          <div className="mt-12 space-y-10">
            {sections.map((section, index) => (
              <section key={section.title} id={`section-${index + 1}`}>
                <h2 className="font-display text-xl font-semibold tracking-tight sm:text-2xl">
                  {index + 1}. {section.title}
                </h2>
                <div className="mt-4 space-y-3 text-sm leading-relaxed text-muted sm:text-base">
                  {section.body}
                </div>
              </section>
            ))}
          </div>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
