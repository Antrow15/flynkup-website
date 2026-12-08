import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import SiteFooter from "@/components/SiteFooter";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Center",
  description: `Flynk Up Privacy Center — Policies, Terms of Service, Cookies Policy, and your privacy choices.`,
  alternates: { canonical: "/privacy-center" },
};

const cards = [
  {
    href: "/privacy",
    title: "Privacy Policy",
    body: "How we collect, use, share, retain, and protect personal data across our free website and apps — including product improvement and worldwide users.",
  },
  {
    href: "/cookies",
    title: "Cookies Policy",
    body: "What cookies and similar technologies are, why we use them, which are essential, and how you can control them in your browser or device.",
  },
  {
    href: "/terms",
    title: "Terms of Service",
    body: "The binding User Agreement for Flynk Up: eligibility worldwide, free access, your commitments, content licences, suspension, and liability limits.",
  },
  {
    href: `mailto:${siteConfig.email}`,
    title: "Contact privacy & support",
    body: `Email ${siteConfig.email} for data rights requests, privacy questions, policy notices, or account help.`,
  },
] as const;

const highlights = [
  {
    title: "Free to use",
    body: "Flynk Up apps and core services are free. There is no paid app purchase required to create an account or use the main platform.",
  },
  {
    title: "Data used to improve",
    body: "We use account, gameplay, device, and usage data to operate, secure, personalize, and improvise our products — recommendations, reliability, safety, and new features.",
  },
  {
    title: "Worldwide access",
    body: "Flynk Up is offered worldwide where lawful. Your information may be processed in countries other than where you live so we can run a global service.",
  },
  {
    title: "Your choices",
    body: "You can request access, correction, or deletion where law allows, manage cookies in your browser, and review our full policies any time from this Center.",
  },
] as const;

export default function PrivacyCenterPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 px-5 pt-28 pb-20 sm:px-8">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-medium tracking-[0.18em] text-brand-red uppercase">
            Privacy Center
          </p>
          <h1 className="font-display mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
            Your privacy hub for Flynk Up
          </h1>
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-muted sm:text-lg">
            This Privacy Center collects our company agreements and privacy materials in
            one place — similar in depth to the policy centres used by major platforms,
            written for Flynk Up’s free social gaming products. Read the overview below,
            then open the full documents for complete terms.
          </p>

          <section className="mt-14">
            <h2 className="font-display text-2xl font-semibold tracking-tight">
              At a glance
            </h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {highlights.map((item) => (
                <article
                  key={item.title}
                  className="border-t border-border pt-5"
                >
                  <h3 className="font-display text-lg font-semibold tracking-tight">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                    {item.body}
                  </p>
                </article>
              ))}
            </div>
          </section>

          <section className="mt-16">
            <h2 className="font-display text-2xl font-semibold tracking-tight">
              Policies & agreements
            </h2>
            <div className="mt-8 grid gap-5 md:grid-cols-2">
              {cards.map((card) => (
                <a
                  key={card.href}
                  href={card.href}
                  className="group rounded-2xl border border-border bg-surface px-5 py-6 transition hover:border-brand-red/40 sm:px-6"
                >
                  <p className="font-display text-xl font-semibold tracking-tight group-hover:text-brand-red">
                    {card.title}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {card.body}
                  </p>
                  <p className="mt-4 text-sm font-medium text-brand-red">
                    Open →
                  </p>
                </a>
              ))}
            </div>
          </section>

          <section className="mt-16 max-w-3xl">
            <h2 className="font-display text-2xl font-semibold tracking-tight">
              How to exercise your rights
            </h2>
            <div className="mt-5 space-y-4 text-sm leading-relaxed text-muted sm:text-base">
              <p>
                Depending on where you live, you may have rights to access, correct,
                delete, export, or restrict processing of personal data, or to object to
                certain processing. To make a request, email{" "}
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="font-medium text-brand-red underline-offset-4 hover:underline"
                >
                  {siteConfig.email}
                </a>{" "}
                with enough detail for us to verify your identity and locate your account.
              </p>
              <p>
                For cookie controls, see the{" "}
                <a href="/cookies" className="font-medium text-brand-red underline-offset-4 hover:underline">
                  Cookies Policy
                </a>
                . For full processing details, see the{" "}
                <a href="/privacy" className="font-medium text-brand-red underline-offset-4 hover:underline">
                  Privacy Policy
                </a>
                .
              </p>
            </div>
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
