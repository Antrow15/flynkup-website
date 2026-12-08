import type { Metadata } from "next";
import LegalDoc from "@/components/LegalDoc";
import LegalMail from "@/components/LegalMail";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Cookies Policy",
  description: `Cookies Policy for ${siteConfig.name}: essential, preference, analytics, and security cookies for our social gaming website and apps.`,
  alternates: { canonical: "/cookies" },
};

export default function CookiesPage() {
  return (
    <LegalDoc
      eyebrow="Privacy Center"
      title="Cookies Policy"
      effectiveDate="1 January 2025"
      overview={
        <>
          <p>
            This Cookies Policy explains how {siteConfig.legalName} (“Flynk Up”, “we”, “us”,
            or “our”) uses cookies and similar technologies on {siteConfig.url}, related web
            pages, and in connection with our apps where web technologies, SDKs, or local
            storage are used.
          </p>
          <p>
            “Cookies” in this Policy means cookies, local storage, pixels, tags, SDKs, and
            similar technologies that store or access information on your browser or device.
            Except as stated here, our{" "}
            <a href="/privacy" className="font-medium text-brand-red underline-offset-4 hover:underline">
              Privacy Policy
            </a>{" "}
            applies to personal data collected via cookies. See also the{" "}
            <a href="/privacy-center" className="font-medium text-brand-red underline-offset-4 hover:underline">
              Privacy Center
            </a>{" "}
            and{" "}
            <a href="/terms" className="font-medium text-brand-red underline-offset-4 hover:underline">
              Terms of Service
            </a>
            .
          </p>
        </>
      }
      sections={[
        {
          id: "what",
          title: "What cookies are",
          body: (
            <>
              <p>
                Cookies are small pieces of text stored by your browser. They let websites
                remember your device, session, or preferences. Similar technologies on mobile
                can include SDK identifiers and on-device storage used for login, security,
                analytics, and feature flags.
              </p>
              <ul className="list-disc space-y-2 pl-5">
                <li>
                  <strong className="font-semibold text-foreground">Session cookies</strong> —
                  expire when you close the browser
                </li>
                <li>
                  <strong className="font-semibold text-foreground">Persistent cookies</strong> —
                  remain until they expire or you delete them
                </li>
                <li>
                  <strong className="font-semibold text-foreground">First-party cookies</strong> —
                  set by Flynk Up
                </li>
                <li>
                  <strong className="font-semibold text-foreground">Third-party cookies</strong> —
                  set by vendors that help us operate analytics, security, or infrastructure
                </li>
              </ul>
            </>
          ),
        },
        {
          id: "why",
          title: "Why we use cookies",
          body: (
            <p>
              Cookies help us provide a signed-in social gaming experience, keep accounts
              secure, remember settings, measure performance, improve the free Products, and
              support safety systems that detect abuse or automated attacks. They are not used
              to sell your personal data.
            </p>
          ),
        },
        {
          id: "types",
          title: "Types of cookies we use",
          subsections: [
            {
              title: "Strictly necessary / essential",
              body: (
                <p>
                  Required for authentication, load balancing, CSRF/security tokens, fraud
                  prevention, Ban enforcement signals at the edge where applicable, and
                  delivering the page or API response you requested. The Service may not
                  function if these are blocked.
                </p>
              ),
            },
            {
              title: "Functionality and preferences",
              body: (
                <p>
                  Remember theme (light/dark), language, UI state, and similar choices so your
                  experience stays consistent across visits.
                </p>
              ),
            },
            {
              title: "Analytics and performance",
              body: (
                <p>
                  Help us understand traffic, feature usage, errors, and latency so we can
                  improve feed quality, game loading, and reliability. Where law requires
                  consent for non-essential analytics, we will rely on consent or equivalent
                  controls.
                </p>
              ),
            },
            {
              title: "Security and integrity",
              body: (
                <p>
                  Help detect bots, credential stuffing, scraping, and other abusive automated
                  traffic that can harm players or the platform.
                </p>
              ),
            },
          ],
        },
        {
          id: "where",
          title: "Where cookies are used",
          body: (
            <ul className="list-disc space-y-2 pl-5">
              <li>Flynk Up marketing and company website</li>
              <li>Logged-in web experiences, if offered</li>
              <li>In-app WebViews or embedded web content</li>
              <li>Pages that load our scripts or embeds</li>
            </ul>
          ),
        },
        {
          id: "partners",
          title: "Other companies’ cookies",
          body: (
            <p>
              Hosting, analytics, security, or measurement partners may set or read cookies
              to provide services to us under contract. They are not permitted to use Flynk Up
              cookie data to sell your identity. Third-party websites outside Flynk Up have
              their own cookie policies.
            </p>
          ),
        },
        {
          id: "controls",
          title: "How you can control cookies",
          body: (
            <>
              <ul className="list-disc space-y-2 pl-5">
                <li>Browser settings — block or delete cookies (essential cookies may break login)</li>
                <li>Private/incognito mode — limits persistent storage</li>
                <li>Device settings — limit tracking/advertising IDs where the OS allows</li>
                <li>In-product preferences — theme and similar settings stored locally</li>
                <li>
                  Contact <LegalMail /> for questions about cookie-related processing
                </li>
              </ul>
              <p>
                Clearing cookies may sign you out and reset preferences. It does not delete
                your full account data on our servers — use in-app account controls or email
                us for account deletion requests.
              </p>
            </>
          ),
        },
        {
          id: "changes",
          title: "Changes",
          body: (
            <p>
              We may update this Cookies Policy as our Products evolve. The effective date
              above shows the current version. Continued use after changes means you
              acknowledge the updated Policy.
            </p>
          ),
        },
        {
          id: "contact",
          title: "Contact",
          body: (
            <p>
              Cookie questions: <LegalMail />.
            </p>
          ),
        },
      ]}
    />
  );
}
