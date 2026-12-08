import type { Metadata } from "next";
import LegalDoc from "@/components/LegalDoc";
import LegalMail from "@/components/LegalMail";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Full Privacy Policy for ${siteConfig.name}: social gaming data, moderation, violence-related safety processing, E2EE, rights, and worldwide transfers.`,
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalDoc
      eyebrow="Privacy Center"
      title="Privacy Policy"
      effectiveDate="1 January 2025"
      overview={
        <>
          <p>
            This Privacy Policy explains how {siteConfig.legalName} (“Flynk Up”, “we”, “us”,
            or “our”) collects, uses, shares, retains, and protects personal information when
            you use our free websites, apps, games, social features, and related services
            (the “Services”). It applies worldwide to users and visitors of Products that
            link to this Policy.
          </p>
          <p>
            Flynk Up is a social gaming platform. That means we process account data, social
            graph data, gameplay telemetry, messages metadata, device data, and — where needed
            for safety — signals used to detect abuse, cheating, illegal Content, and real-world
            harm. Some games may include violent or mature themes; related safety and age-gating
            systems may process data to apply warnings, restrictions, or enforcement.
          </p>
          <p>
            By using the Services you agree to this Policy together with our{" "}
            <a href="/terms" className="font-medium text-brand-red underline-offset-4 hover:underline">
              Terms of Service
            </a>{" "}
            and{" "}
            <a href="/cookies" className="font-medium text-brand-red underline-offset-4 hover:underline">
              Cookies Policy
            </a>
            . For a plain-language map of documents, open the{" "}
            <a href="/privacy-center" className="font-medium text-brand-red underline-offset-4 hover:underline">
              Privacy Center
            </a>
            .
          </p>
        </>
      }
      sections={[
        {
          id: "controller",
          title: "Who is responsible",
          body: (
            <>
              <p>
                The data controller for the Services is {siteConfig.legalName}. Privacy and
                data-rights requests: <LegalMail />.
              </p>
              <p>
                If we appoint a local representative or data protection officer where law
                requires, we will publish those contact details in the Privacy Center or this
                Policy.
              </p>
            </>
          ),
        },
        {
          id: "scope",
          title: "Scope and free Services",
          body: (
            <p>
              This Policy covers personal data processed in connection with Flynk Up’s free
              core Services. There is no paid app requirement to use the main platform. We
              still process data that is necessary to run a free social gaming product
              securely, personalize discovery, prevent abuse, enforce bans, and improve
              features. This Policy does not cover independent third-party websites, app
              stores, or games we do not control.
            </p>
          ),
        },
        {
          id: "collect",
          title: "Information we collect",
          body: (
            <p>
              We collect information you provide, information collected automatically, and
              information from other sources.
            </p>
          ),
          subsections: [
            {
              title: "Account and profile data",
              body: (
                <p>
                  Username, display name, email address, password (stored using protected
                  hashing), avatar/cover images, bio, website links, birth date or age signals
                  where collected, gender if you choose to provide it, language, and privacy
                  settings (public/private profile, notification preferences).
                </p>
              ),
            },
            {
              title: "Social and community data",
              body: (
                <p>
                  Friends/follows, follow requests, blockers, profile visits where featured,
                  comments, likes, bookmarks, shares, reports you submit, and appeal
                  submissions related to enforcement actions.
                </p>
              ),
            },
            {
              title: "Gameplay and competition data",
              body: (
                <p>
                  Games opened or completed, session length, scores, challenge invites and
                  results, leaderboard placements, play streaks, crash events tied to a
                  session, and anti-cheat / integrity signals (for example abnormal input
                  patterns or client integrity checks where implemented).
                </p>
              ),
            },
            {
              title: "User Content and creator uploads",
              body: (
                <p>
                  Posts, media, game packages or studio assets, captions, and related
                  metadata (creation time, format, file size). We may scan or analyze User
                  Content and Game Content for malware, policy violations, age-appropriateness,
                  violent/illegal material, and copyright abuse using automated tools and
                  human review.
                </p>
              ),
            },
            {
              title: "Messages",
              body: (
                <p>
                  Participant IDs, timestamps, delivery/read state, device identifiers used
                  for delivery, and report metadata. Where end-to-end encryption is enabled,
                  message bodies are encrypted so we cannot read plaintext contents in normal
                  operation; encryption does not prevent account-level enforcement based on
                  reports, metadata, or legal process.
                </p>
              ),
            },
            {
              title: "Device, log, and technical data",
              body: (
                <p>
                  IP address, device model, OS version, app version, browser type, language,
                  time zone, network type, crash logs, diagnostics, referrer URLs, and
                  identifiers we assign to your account or installation.
                </p>
              ),
            },
            {
              title: "Approximate location",
              body: (
                <p>
                  Derived from IP address or device settings. Precise location is collected
                  only if you grant permission for a feature that needs it, and you may revoke
                  permission in device settings.
                </p>
              ),
            },
            {
              title: "Cookies and similar technologies",
              body: (
                <p>
                  As described in the Cookies Policy: essential auth/security cookies,
                  preference cookies (including theme), analytics cookies, and similar SDKs or
                  local storage keys.
                </p>
              ),
            },
            {
              title: "Safety, violence, and enforcement data",
              body: (
                <p>
                  Reports about threats, harassment, real-world violence incitement, illegal
                  Content, or misuse of violent Game Content; moderator notes; strike/ban
                  history; evidence preserved for investigations; and outputs of automated
                  classifiers that detect policy-violating material (including prohibited
                  violent or sexual Content). Entertainment violence inside allowed games is
                  not by itself treated as prohibited Content, but related age gates and
                  labels may rely on classification data.
                </p>
              ),
            },
            {
              title: "Information from other sources",
              body: (
                <ul className="list-disc space-y-2 pl-5">
                  <li>Third-party login providers if you choose to link them</li>
                  <li>App stores and OS platforms required for distribution</li>
                  <li>Security, anti-abuse, analytics, and hosting vendors</li>
                  <li>Other users (tags, mentions, reports) and public sources</li>
                  <li>Legal authorities when they provide information lawfully</li>
                </ul>
              ),
            },
          ],
        },
        {
          id: "use",
          title: "How we use information",
          body: (
            <>
              <p>We use personal data to:</p>
              <ul className="list-disc space-y-2 pl-5">
                <li>Create and manage accounts and authenticate sessions</li>
                <li>Provide the playable feed, social graph, challenges, and leaderboards</li>
                <li>Personalize recommendations and discovery of games and people</li>
                <li>
                  Improve, research, test, and improvise the Products (performance, ranking,
                  studio tools, UX, and new features)
                </li>
                <li>Enable messaging and notification delivery</li>
                <li>
                  Moderate Content and enforce the Terms — including bans for illegal
                  activity, real-world violent threats, hate, exploitation, cheating, and
                  other prohibited conduct
                </li>
                <li>
                  Apply age gates, mature-content labels, and safety interventions related to
                  violent or mature Game Content
                </li>
                <li>Detect fraud, spam, malware, and account takeover</li>
                <li>Measure Service health and debug failures</li>
                <li>Communicate service notices and respond to support</li>
                <li>Comply with law and establish, exercise, or defend legal claims</li>
                <li>Create aggregated or de-identified statistics</li>
              </ul>
            </>
          ),
        },
        {
          id: "legal-bases",
          title: "Legal bases (where GDPR/UK GDPR or similar apply)",
          body: (
            <ul className="list-disc space-y-2 pl-5">
              <li>
                <strong className="font-semibold text-foreground">Contract</strong> — providing
                the Services you request
              </li>
              <li>
                <strong className="font-semibold text-foreground">Legitimate interests</strong> —
                security, product improvement, personalization, anti-cheat, abuse prevention,
                and keeping the community safe (balanced against your rights)
              </li>
              <li>
                <strong className="font-semibold text-foreground">Consent</strong> — optional
                cookies, precise location, marketing emails where required, or other
                consent-based features
              </li>
              <li>
                <strong className="font-semibold text-foreground">Legal obligation</strong> —
                responding to lawful requests and mandatory retention
              </li>
              <li>
                <strong className="font-semibold text-foreground">Vital interests</strong> —
                rare cases involving imminent risk of serious harm
              </li>
            </ul>
          ),
        },
        {
          id: "sharing",
          title: "How we share information",
          body: (
            <>
              <p>We do not sell your personal information. We may share data with:</p>
              <ul className="list-disc space-y-2 pl-5">
                <li>
                  <strong className="font-semibold text-foreground">Service providers</strong> —
                  cloud hosting, storage, CDN, analytics, crash reporting, email delivery,
                  customer support tooling, security vendors
                </li>
                <li>
                  <strong className="font-semibold text-foreground">Other users</strong> —
                  information you make visible (profile, public gameplay activity, comments)
                </li>
                <li>
                  <strong className="font-semibold text-foreground">Safety partners / authorities</strong> —
                  when required by law or to prevent serious harm, exploitation, or violent crime
                </li>
                <li>
                  <strong className="font-semibold text-foreground">Professional advisers</strong> —
                  lawyers, auditors, insurers under confidentiality
                </li>
                <li>
                  <strong className="font-semibold text-foreground">Business transfers</strong> —
                  merger, acquisition, financing, or sale of assets
                </li>
              </ul>
            </>
          ),
        },
        {
          id: "international",
          title: "International transfers",
          body: (
            <p>
              Flynk Up operates worldwide. Your data may be processed in countries other than
              your own, including countries that may have different data-protection standards.
              Where required, we use appropriate safeguards (such as contractual clauses) for
              cross-border transfers.
            </p>
          ),
        },
        {
          id: "retention",
          title: "Retention",
          body: (
            <>
              <p>We keep data only as long as needed for the purposes above, including:</p>
              <ul className="list-disc space-y-2 pl-5">
                <li>Account data — for the life of the account, then deletion/de-identification within a reasonable period</li>
                <li>Gameplay and logs — for product operation, anti-abuse, and analytics windows</li>
                <li>Ban and safety records — as needed to prevent evasion and meet legal duties</li>
                <li>Backup copies — for a limited disaster-recovery period</li>
              </ul>
              <p>
                Exact periods vary by data type and legal requirements. When no longer needed,
                we delete or de-identify data where practical.
              </p>
            </>
          ),
        },
        {
          id: "security",
          title: "Security",
          body: (
            <p>
              We use technical and organizational measures designed to protect personal data
              (access controls, encryption in transit where appropriate, hashed passwords,
              monitoring). No system is perfectly secure. You must protect your credentials
              and device. Report suspected breaches affecting your account to <LegalMail />.
            </p>
          ),
        },
        {
          id: "children",
          title: "Children and teens",
          body: (
            <p>
              The Services are not directed to children under 13 (or the higher minimum age
              in your country). We do not knowingly collect personal data from children below
              that age. Teens above the minimum age may still see Game Content with fantasy or
              competitive violence depending on product design and local rules; parents/guardians
              should supervise use. If you believe we have collected data from an underage
              child, contact <LegalMail /> for deletion.
            </p>
          ),
        },
        {
          id: "rights",
          title: "Your rights and choices",
          body: (
            <>
              <p>
                Depending on your location (for example EEA/UK, certain US states, India, or
                other regions), you may have rights to:
              </p>
              <ul className="list-disc space-y-2 pl-5">
                <li>Access and receive a copy of personal data</li>
                <li>Correct inaccurate data</li>
                <li>Delete data or close your account</li>
                <li>Restrict or object to certain processing</li>
                <li>Data portability</li>
                <li>Withdraw consent where processing is consent-based</li>
                <li>Appeal certain decisions or lodge a complaint with a supervisory authority</li>
              </ul>
              <p>
                To exercise rights, email <LegalMail />. We may verify identity and deny
                requests that are unlawful, excessive, or would compromise others’ privacy or
                security. We do not sell personal information. Cookie controls are described in
                the Cookies Policy.
              </p>
            </>
          ),
        },
        {
          id: "automated",
          title: "Automated systems and profiling",
          body: (
            <p>
              We use automated systems to recommend games, detect spam/cheating/abuse, and
              support moderation. These systems may profile usage patterns to personalize the
              feed or prioritize safety review. They are not intended to produce legal or
              similarly significant effects solely by automated means without human involvement
              where such decisions are restricted by law. You may contact us about significant
              enforcement actions affecting your account.
            </p>
          ),
        },
        {
          id: "changes",
          title: "Changes to this Policy",
          body: (
            <p>
              We may update this Privacy Policy. The effective date shows the current version.
              Material changes may also be noted in the Privacy Center or in-product notices.
              Continued use after the effective date means you accept the updated Policy.
            </p>
          ),
        },
        {
          id: "contact",
          title: "Contact",
          body: (
            <p>
              Privacy, data rights, and safety-data questions: <LegalMail />. Related pages:{" "}
              <a href="/privacy-center" className="font-medium text-brand-red underline-offset-4 hover:underline">
                Privacy Center
              </a>
              ,{" "}
              <a href="/terms" className="font-medium text-brand-red underline-offset-4 hover:underline">
                Terms of Service
              </a>
              ,{" "}
              <a href="/cookies" className="font-medium text-brand-red underline-offset-4 hover:underline">
                Cookies Policy
              </a>
              .
            </p>
          ),
        },
      ]}
    />
  );
}
