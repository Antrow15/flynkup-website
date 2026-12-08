import type { Metadata } from "next";
import LegalDoc from "@/components/LegalDoc";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${siteConfig.name} collects, uses, and protects personal information.`,
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalDoc
      eyebrow="Legal"
      title="Privacy Policy"
      effectiveDate="December 8, 2026"
      intro={`This Privacy Policy explains how ${siteConfig.legalName} (“Flynk Up”, “we”, “us”, or “our”) collects, uses, shares, and protects information when you visit ${siteConfig.url}, use our apps, or otherwise interact with our products and services.`}
      sections={[
        {
          title: "Who we are",
          body: (
            <>
              <p>
                {siteConfig.legalName} operates the Flynk Up website, applications,
                and related social gaming services. For privacy questions, contact us
                at{" "}
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="font-medium text-brand-red underline-offset-4 hover:underline"
                >
                  {siteConfig.email}
                </a>
                .
              </p>
            </>
          ),
        },
        {
          title: "Information we collect",
          body: (
            <>
              <p>We may collect:</p>
              <ul className="list-disc space-y-2 pl-5">
                <li>
                  <strong className="font-semibold text-foreground">Account information</strong>{" "}
                  such as username, display name, email address, password, and profile details
                  you choose to provide.
                </li>
                <li>
                  <strong className="font-semibold text-foreground">Usage data</strong>{" "}
                  including games played, challenges, leaderboard activity, device type,
                  app version, and approximate diagnostics needed to keep the service reliable.
                </li>
                <li>
                  <strong className="font-semibold text-foreground">Communications</strong>{" "}
                  you send us (for example support or partnership emails).
                </li>
                <li>
                  <strong className="font-semibold text-foreground">Technical data</strong>{" "}
                  such as IP address, browser type, and cookies or similar technologies
                  used for essential site functions and analytics where enabled.
                </li>
              </ul>
            </>
          ),
        },
        {
          title: "How we use information",
          body: (
            <>
              <p>We use information to:</p>
              <ul className="list-disc space-y-2 pl-5">
                <li>Provide, operate, and improve Flynk Up products and features</li>
                <li>Create and manage accounts, profiles, friends, chat, and gameplay features</li>
                <li>Communicate about product updates, security notices, and support requests</li>
                <li>Protect against fraud, abuse, and unauthorized access</li>
                <li>Comply with legal obligations and enforce our Terms & Conditions</li>
              </ul>
            </>
          ),
        },
        {
          title: "Sharing of information",
          body: (
            <>
              <p>
                We do not sell your personal information. We may share information with:
              </p>
              <ul className="list-disc space-y-2 pl-5">
                <li>
                  Service providers who help us host, secure, analyze, or operate the
                  platform under confidentiality obligations
                </li>
                <li>
                  Other users, when you choose to make profile or gameplay activity visible
                  through social features
                </li>
                <li>
                  Authorities when required by law or to protect the rights, safety, and
                  integrity of Flynk Up and our users
                </li>
              </ul>
            </>
          ),
        },
        {
          title: "Data retention",
          body: (
            <p>
              We retain personal information only as long as needed for the purposes
              described in this policy, including providing the service, resolving disputes,
              enforcing agreements, and meeting legal requirements. You may request deletion
              of your account subject to applicable law and legitimate retention needs.
            </p>
          ),
        },
        {
          title: "Security",
          body: (
            <p>
              We use administrative, technical, and organizational measures designed to
              protect personal information. No method of transmission or storage is
              completely secure, so we cannot guarantee absolute security.
            </p>
          ),
        },
        {
          title: "Children’s privacy",
          body: (
            <p>
              Flynk Up is not directed to children under 13 (or the minimum age required
              in your jurisdiction). We do not knowingly collect personal information from
              children. If you believe a child has provided us information, contact{" "}
              <a
                href={`mailto:${siteConfig.email}`}
                className="font-medium text-brand-red underline-offset-4 hover:underline"
              >
                {siteConfig.email}
              </a>{" "}
              and we will take appropriate steps.
            </p>
          ),
        },
        {
          title: "Your rights",
          body: (
            <>
              <p>
                Depending on where you live, you may have rights to access, correct, delete,
                or restrict processing of your personal information, or to object to certain
                processing. To exercise these rights, email{" "}
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="font-medium text-brand-red underline-offset-4 hover:underline"
                >
                  {siteConfig.email}
                </a>
                .
              </p>
            </>
          ),
        },
        {
          title: "International transfers",
          body: (
            <p>
              Flynk Up may process information in countries other than where you live.
              Where we do, we take steps designed to ensure appropriate safeguards consistent
              with applicable law.
            </p>
          ),
        },
        {
          title: "Changes to this policy",
          body: (
            <p>
              We may update this Privacy Policy from time to time. The “Effective date”
              above shows when the latest version took effect. Continued use of Flynk Up
              after an update means you acknowledge the revised policy.
            </p>
          ),
        },
        {
          title: "Contact",
          body: (
            <p>
              For privacy requests or questions about this policy, contact{" "}
              <a
                href={`mailto:${siteConfig.email}`}
                className="font-medium text-brand-red underline-offset-4 hover:underline"
              >
                {siteConfig.email}
              </a>
              .
            </p>
          ),
        },
      ]}
    />
  );
}
