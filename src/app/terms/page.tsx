import type { Metadata } from "next";
import LegalDoc from "@/components/LegalDoc";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `Terms governing use of ${siteConfig.name} websites, apps, and services.`,
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalDoc
      eyebrow="Legal"
      title="Terms & Conditions"
      effectiveDate="December 8, 2026"
      intro={`These Terms & Conditions (“Terms”) govern your access to and use of the websites, applications, and services operated by ${siteConfig.legalName} (“Flynk Up”, “we”, “us”, or “our”). By accessing or using Flynk Up, you agree to these Terms.`}
      sections={[
        {
          title: "Agreement to terms",
          body: (
            <p>
              If you do not agree to these Terms, do not use Flynk Up. If you use the
              service on behalf of an organization, you represent that you have authority
              to bind that organization to these Terms.
            </p>
          ),
        },
        {
          title: "Eligibility",
          body: (
            <p>
              You must meet the minimum age required by law in your country to create an
              account and use Flynk Up. Where parental consent is required, you confirm
              that consent has been obtained. You are responsible for the accuracy of the
              information you provide during registration.
            </p>
          ),
        },
        {
          title: "Accounts and security",
          body: (
            <>
              <p>
                You are responsible for maintaining the confidentiality of your login
                credentials and for all activity under your account. Notify us promptly at{" "}
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="font-medium text-brand-red underline-offset-4 hover:underline"
                >
                  {siteConfig.email}
                </a>{" "}
                if you suspect unauthorized access.
              </p>
            </>
          ),
        },
        {
          title: "The Flynk Up service",
          body: (
            <p>
              Flynk Up provides a social gaming experience that may include a playable
              game feed, friends, messaging, challenges, leaderboards, creator tools, and
              related features. Features may change, launch gradually, or be discontinued
              as the product evolves.
            </p>
          ),
        },
        {
          title: "Acceptable use",
          body: (
            <>
              <p>You agree not to:</p>
              <ul className="list-disc space-y-2 pl-5">
                <li>Harass, threaten, abuse, or harm other users</li>
                <li>Upload illegal, infringing, fraudulent, or harmful content</li>
                <li>Cheat, exploit bugs, or interfere with fair play and rankings</li>
                <li>Attempt to access accounts, systems, or data without authorization</li>
                <li>Scrape, reverse engineer, or disrupt the service except as allowed by law</li>
                <li>Use Flynk Up for spam, malware distribution, or commercial abuse</li>
              </ul>
            </>
          ),
        },
        {
          title: "User content",
          body: (
            <p>
              You retain ownership of content you submit, subject to the rights needed for
              Flynk Up to operate the service. By posting or uploading content, you grant
              Flynk Up a worldwide, non-exclusive, royalty-free license to host, store,
              display, reproduce, and distribute that content solely to provide and improve
              the service. You represent that you have the rights necessary to grant this
              license.
            </p>
          ),
        },
        {
          title: "Intellectual property",
          body: (
            <p>
              Flynk Up, its logos, brand assets, software, and related materials are owned
              by {siteConfig.legalName} or its licensors. Except for the limited rights
              granted to use the service, no intellectual property rights are transferred
              to you.
            </p>
          ),
        },
        {
          title: "Third-party services and games",
          body: (
            <p>
              The platform may include links, integrations, or games provided by third
              parties. Those services are governed by their own terms and privacy policies.
              Flynk Up is not responsible for third-party content or practices outside our
              reasonable control.
            </p>
          ),
        },
        {
          title: "Disclaimer of warranties",
          body: (
            <p>
              Flynk Up is provided on an “as is” and “as available” basis. To the fullest
              extent permitted by law, we disclaim warranties of merchantability, fitness
              for a particular purpose, and non-infringement. We do not guarantee that the
              service will be uninterrupted, secure, or error-free.
            </p>
          ),
        },
        {
          title: "Limitation of liability",
          body: (
            <p>
              To the fullest extent permitted by law, {siteConfig.legalName} and its
              directors, employees, and partners will not be liable for indirect,
              incidental, special, consequential, or punitive damages, or any loss of
              profits, data, goodwill, or other intangible losses arising from your use of
              Flynk Up. Our aggregate liability for claims relating to the service is
              limited to the greater of amounts you paid us in the 12 months before the
              claim or USD $50, if no fees were paid.
            </p>
          ),
        },
        {
          title: "Termination",
          body: (
            <p>
              We may suspend or terminate access if you violate these Terms, create risk
              for other users, or misuse the platform. You may stop using Flynk Up at any
              time. Provisions that by their nature should survive termination will survive.
            </p>
          ),
        },
        {
          title: "Changes to these Terms",
          body: (
            <p>
              We may update these Terms periodically. The “Effective date” shows the latest
              version. Continued use after changes become effective constitutes acceptance
              of the updated Terms.
            </p>
          ),
        },
        {
          title: "Governing law",
          body: (
            <p>
              These Terms are governed by applicable laws of the jurisdiction in which
              {` ${siteConfig.legalName} `}
              primarily operates, without regard to conflict-of-law principles, except where
              mandatory local consumer laws provide otherwise.
            </p>
          ),
        },
        {
          title: "Contact",
          body: (
            <p>
              Questions about these Terms can be sent to{" "}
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
