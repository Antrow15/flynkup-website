import type { Metadata } from "next";
import LegalDoc from "@/components/LegalDoc";
import LegalMail from "@/components/LegalMail";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `In-depth Privacy Policy for ${siteConfig.name}: data we collect, how we use it to improve free apps, sharing, cookies, rights, and worldwide processing.`,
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
            This Privacy Policy applies to Flynk Up services (the “Services”), which include
            our websites, apps, software, features, and related products that link to this
            Policy. The Services are operated by {siteConfig.legalName} (“Flynk Up”, “we”,
            “us”, or “our”).
          </p>
          <p>
            We are committed to protecting your privacy. This Policy explains how we collect,
            use, share, retain, and otherwise process personal information in connection with
            our free Services offered worldwide. Capitalized terms not defined here have the
            meaning given in the{" "}
            <a href="/terms" className="font-medium text-brand-red underline-offset-4 hover:underline">
              Terms of Service
            </a>
            .
          </p>
          <p>
            For a map of all privacy materials, visit the{" "}
            <a href="/privacy-center" className="font-medium text-brand-red underline-offset-4 hover:underline">
              Privacy Center
            </a>
            . Cookie details are in the{" "}
            <a href="/cookies" className="font-medium text-brand-red underline-offset-4 hover:underline">
              Cookies Policy
            </a>
            .
          </p>
        </>
      }
      sections={[
        {
          title: "Agreement and who this covers",
          body: (
            <>
              <p>
                By using Flynk Up, creating an account, or continuing after we post updates,
                you agree to this Privacy Policy together with the Terms of Service and
                Cookies Policy. If you do not agree, do not use the Services.
              </p>
              <p>
                This Policy covers users and visitors of our website and apps worldwide. It
                does not cover independent third-party sites, stores, or games we do not
                control.
              </p>
            </>
          ),
        },
        {
          title: "Information we collect",
          body: (
            <p>
              We collect information in three ways: information you provide, information
              collected automatically, and information from other sources.
            </p>
          ),
          subsections: [
            {
              title: "Information you provide",
              body: (
                <ul className="list-disc space-y-2 pl-5">
                  <li>
                    <strong className="font-semibold text-foreground">Account information</strong> —
                    username, display name, email, password (stored in protected form), avatar,
                    bio, birth date or age signals where collected, and profile settings.
                  </li>
                  <li>
                    <strong className="font-semibold text-foreground">User content</strong> —
                    posts, comments, profile media, game uploads or studio assets, challenge
                    content, and other materials you create or publish.
                  </li>
                  <li>
                    <strong className="font-semibold text-foreground">Messages</strong> —
                    messaging metadata (for example participants, timestamps, delivery state).
                    Where end-to-end encryption is enabled for chats, message contents are
                    encrypted so Flynk Up cannot read them in transit or at rest in that
                    encrypted form; we may still process metadata needed to deliver the service.
                  </li>
                  <li>
                    <strong className="font-semibold text-foreground">Communications</strong> —
                    support emails, partnership inquiries, and feedback you send to{" "}
                    <LegalMail />.
                  </li>
                  <li>
                    <strong className="font-semibold text-foreground">Preferences</strong> —
                    notification, privacy, and theme settings.
                  </li>
                </ul>
              ),
            },
            {
              title: "Automatically collected information",
              body: (
                <ul className="list-disc space-y-2 pl-5">
                  <li>
                    <strong className="font-semibold text-foreground">Usage data</strong> —
                    games played, feed interactions, likes, follows, challenges, leaderboard
                    activity, session length, feature use, and crash/diagnostic events.
                  </li>
                  <li>
                    <strong className="font-semibold text-foreground">Device and technical data</strong> —
                    device model, OS, app version, browser, language, IP address, approximate
                    network info, time zone, identifiers we assign, and performance metrics.
                  </li>
                  <li>
                    <strong className="font-semibold text-foreground">Approximate location</strong> —
                    derived from IP or device settings; precise location only if you grant
                    permission for a feature that needs it.
                  </li>
                  <li>
                    <strong className="font-semibold text-foreground">Cookies and similar technologies</strong> —
                    as described in the Cookies Policy (session and persistent cookies, local
                    storage, SDKs, pixels where used).
                  </li>
                </ul>
              ),
            },
            {
              title: "Information from other sources",
              body: (
                <ul className="list-disc space-y-2 pl-5">
                  <li>Third-party sign-in providers if you choose to link them</li>
                  <li>App stores and platform partners required to distribute the app</li>
                  <li>Security, anti-abuse, and analytics vendors that help operate the Services</li>
                  <li>Public sources or other users when you are mentioned in content or reports</li>
                </ul>
              ),
            },
          ],
        },
        {
          title: "How we use your information",
          body: (
            <>
              <p>We use the information we collect to:</p>
              <ul className="list-disc space-y-2 pl-5">
                <li>Operate and administer the free Services (accounts, feed, play, social features)</li>
                <li>Personalize content, recommendations, and discovery</li>
                <li>
                  Improve, optimize, research, and improvise the Products — including ranking,
                  performance, reliability, studio tools, and new features
                </li>
                <li>Enable social functions (friends, follows, challenges, leaderboards)</li>
                <li>Communicate service notices and respond to support</li>
                <li>Detect fraud, cheating, spam, abuse, and security incidents</li>
                <li>Enforce the Terms of Service and protect community safety</li>
                <li>Comply with law and defend legal rights</li>
                <li>Create aggregated or de-identified insights that do not identify you</li>
              </ul>
              <p>
                By using the free Services, you acknowledge that product improvement and
                improvisation based on usage and related data is a core processing purpose.
              </p>
            </>
          ),
        },
        {
          title: "Legal bases (where applicable)",
          body: (
            <ul className="list-disc space-y-2 pl-5">
              <li>Performance of our contract with you (providing the Services)</li>
              <li>Legitimate interests (security, improvement, analytics, abuse prevention, personalization)</li>
              <li>Consent where required (certain cookies, optional permissions)</li>
              <li>Legal obligations</li>
            </ul>
          ),
        },
        {
          title: "How we share information",
          body: (
            <>
              <p>
                We do not sell your personal information. We may share information as follows:
              </p>
              <ul className="list-disc space-y-2 pl-5">
                <li>
                  <strong className="font-semibold text-foreground">Service providers</strong> —
                  hosting, storage, analytics, messaging infrastructure, security, customer
                  support, and similar vendors under contracts that limit their use of data
                </li>
                <li>
                  <strong className="font-semibold text-foreground">Other users</strong> —
                  profile and activity you make visible through social and gameplay features
                </li>
                <li>
                  <strong className="font-semibold text-foreground">Legal and safety</strong> —
                  when required by law or to protect Flynk Up, users, or the public
                </li>
                <li>
                  <strong className="font-semibold text-foreground">Business transfers</strong> —
                  if we merge, reorganize, or transfer assets, data may move under continued
                  protections
                </li>
              </ul>
            </>
          ),
        },
        {
          title: "International transfers",
          body: (
            <p>
              Flynk Up is available worldwide. Information may be processed in countries
              other than where you live. Where required, we use appropriate safeguards for
              cross-border transfers. Using the Services means you understand that global
              operation may involve such processing.
            </p>
          ),
        },
        {
          title: "Retention",
          body: (
            <p>
              We retain personal data only as long as needed for the purposes in this Policy:
              providing the free Services, improving products, resolving disputes, enforcing
              agreements, and meeting legal duties. When no longer needed, we delete or
              de-identify data where practical. Backups may persist for a limited period.
              Safety, fraud, or legal holds may require longer retention in specific cases.
            </p>
          ),
        },
        {
          title: "Security",
          body: (
            <p>
              We use administrative, technical, and organizational measures designed to
              protect personal data. No method of transmission or storage is completely
              secure. Protect your password and device access. Report suspected unauthorized
              access to <LegalMail />.
            </p>
          ),
        },
        {
          title: "Children",
          body: (
            <p>
              The Services are not directed to children under 13 (or the higher minimum age
              in your country). We do not knowingly collect personal data from children below
              that age. If you believe a child provided data, contact <LegalMail /> and we
              will take appropriate steps.
            </p>
          ),
        },
        {
          title: "Your rights and choices",
          body: (
            <>
              <p>
                Depending on your location, you may have rights to access, correct, delete,
                export, or restrict processing of personal data; object to certain processing;
                and withdraw consent where processing is consent-based. Some regions also
                provide rights related to automated decision-making or “do not sell/share”
                signals — we do not sell personal information.
              </p>
              <p>
                To exercise rights, email <LegalMail />. We may need to verify your request.
                You can also manage certain settings in-app, revoke device permissions, or
                delete the app. Cookie controls are described in the Cookies Policy.
              </p>
            </>
          ),
        },
        {
          title: "Cookies and similar technologies",
          body: (
            <p>
              We use cookies and similar technologies to operate the Services, keep you signed
              in, remember preferences (including theme), measure usage, and improve the
              Products. See the{" "}
              <a href="/cookies" className="font-medium text-brand-red underline-offset-4 hover:underline">
                Cookies Policy
              </a>{" "}
              for full details and controls.
            </p>
          ),
        },
        {
          title: "Changes to this Policy",
          body: (
            <p>
              We may update this Privacy Policy. The effective date above shows the current
              version. Material changes may also be highlighted in the Privacy Center or
              in-product. Continued use after an update means you accept the revised Policy.
            </p>
          ),
        },
        {
          title: "Contact",
          body: (
            <p>
              Privacy questions, data rights requests, and policy notices: <LegalMail />.
              More resources:{" "}
              <a href="/privacy-center" className="font-medium text-brand-red underline-offset-4 hover:underline">
                Privacy Center
              </a>
              .
            </p>
          ),
        },
      ]}
    />
  );
}
