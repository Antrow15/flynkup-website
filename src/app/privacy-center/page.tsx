import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import SiteFooter from "@/components/SiteFooter";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Center",
  description: `Flynk Up Privacy Center — Terms of Service, Privacy Policy, Cookies Policy, safety, violence in games, bans, and your privacy choices.`,
  alternates: { canonical: "/privacy-center" },
};

const cards = [
  {
    href: "/terms",
    title: "Terms of Service",
    body: "Full User Agreement: eligibility worldwide, free access, accounts, social gaming rules, violent/mature Game Content, detailed bans, fair play, licences, moderation, and liability.",
  },
  {
    href: "/privacy",
    title: "Privacy Policy",
    body: "What we collect across social + gaming (profiles, play data, messages metadata, safety signals), how we use it to operate and improve Flynk Up, sharing, retention, and your rights.",
  },
  {
    href: "/cookies",
    title: "Cookies Policy",
    body: "Essential, preference, analytics, and security cookies — why we use them and how to control them in your browser or device.",
  },
  {
    href: `mailto:${siteConfig.email}`,
    title: "Contact & data requests",
    body: `Email ${siteConfig.email} for privacy rights, Ban questions, safety reports that need escalation, or policy notices.`,
  },
] as const;

const highlights = [
  {
    title: "Free social gaming",
    body: "Core apps and Services are free. We still process data needed to run a secure, personalized playable feed and social features.",
  },
  {
    title: "Games may include violence",
    body: "Some games depict combat, weapons, fantasy harm, or other mature themes as entertainment. Real-world threats, gore posts, and violent crime content are banned under the Terms.",
  },
  {
    title: "Strict bans for abuse",
    body: "Illegal activity, exploitation of minors, hate, harassment, cheating, malware, Ban evasion, and doxxing can result in temporary or permanent Ban without refund (the Service is free).",
  },
  {
    title: "Safety processing",
    body: "We may use automated systems and human review on reports, metadata, and User Content to enforce rules, apply age gates, and protect the community.",
  },
  {
    title: "Data used to improve",
    body: "Gameplay, device, and usage data help us improvise recommendations, reliability, anti-cheat, and new features worldwide.",
  },
  {
    title: "Your choices",
    body: "Request access, correction, or deletion where law allows; manage cookies in your browser; review full policies any time from this Center.",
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
            Privacy, safety, and agreements for Flynk Up
          </h1>
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-muted sm:text-lg">
            This Privacy Center is the company hub for Flynk Up’s legal and privacy
            materials — written for a social network built around games. It covers free
            access, worldwide use, mature or violent Game Content, Community Standards and
            bans, and how we process data to operate and improve the Products.
          </p>

          <section className="mt-14">
            <h2 className="font-display text-2xl font-semibold tracking-tight">
              At a glance
            </h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {highlights.map((item) => (
                <article key={item.title} className="border-t border-border pt-5">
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
                  <p className="mt-3 text-sm leading-relaxed text-muted">{card.body}</p>
                  <p className="mt-4 text-sm font-medium text-brand-red">Open →</p>
                </a>
              ))}
            </div>
          </section>

          <section className="mt-16 max-w-3xl">
            <h2 className="font-display text-2xl font-semibold tracking-tight">
              Safety, violence, and bans
            </h2>
            <div className="mt-5 space-y-4 text-sm leading-relaxed text-muted sm:text-base">
              <p>
                Entertainment violence inside games may appear on Flynk Up. Content that
                threatens real people, glorifies real-world violent crime, exploits minors,
                or shares graphic real-world gore is prohibited. We may remove Content,
                restrict features, or Ban accounts as described in the Terms of Service.
              </p>
              <p>
                Parents and guardians should supervise minors and decide whether mature or
                violent games are appropriate. Age gates and labels may apply; do not bypass
                them.
              </p>
            </div>
          </section>

          <section className="mt-16 max-w-3xl">
            <h2 className="font-display text-2xl font-semibold tracking-tight">
              How to exercise your rights
            </h2>
            <div className="mt-5 space-y-4 text-sm leading-relaxed text-muted sm:text-base">
              <p>
                Depending on where you live, you may request access, correction, deletion,
                export, or restriction of personal data. Email{" "}
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="font-medium text-brand-red underline-offset-4 hover:underline"
                >
                  {siteConfig.email}
                </a>{" "}
                with enough detail to verify your account. For cookies, see the Cookies
                Policy. For full processing details, see the Privacy Policy.
              </p>
            </div>
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
