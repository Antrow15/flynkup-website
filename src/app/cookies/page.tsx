import type { Metadata } from "next";
import LegalDoc from "@/components/LegalDoc";
import LegalMail from "@/components/LegalMail";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Cookies Policy",
  description: `Cookies Policy for ${siteConfig.name}: what cookies are, why we use them, essential vs optional cookies, and how to control them.`,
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
            Cookies are small pieces of text used to store information on web browsers.
            Cookies store and receive identifiers and other information on computers, phones,
            and other devices. Other technologies — including data stored on your browser or
            device, device identifiers, SDKs, pixels, and local storage — are used for
            similar purposes. In this policy, we call all of these technologies “cookies”.
          </p>
          <p>
            We use cookies if you visit {siteConfig.url}, use Flynk Up apps or related
            Products, or interact with features that rely on our web technologies. Cookies
            help us offer the Products to you and understand information we receive about
            your use of the Services, whether or not you are logged in.
          </p>
          <p>
            Except as stated here, our{" "}
            <a href="/privacy" className="font-medium text-brand-red underline-offset-4 hover:underline">
              Privacy Policy
            </a>{" "}
            applies to personal data collected via cookies. See also the{" "}
            <a href="/privacy-center" className="font-medium text-brand-red underline-offset-4 hover:underline">
              Privacy Center
            </a>
            .
          </p>
        </>
      }
      sections={[
        {
          title: "Why we use cookies",
          body: (
            <>
              <p>
                Cookies help us provide, protect, and improve Flynk Up — for example by
                keeping you signed in, remembering preferences, measuring performance,
                personalising discovery, and supporting a safer experience. We use:
              </p>
              <ul className="list-disc space-y-2 pl-5">
                <li>
                  <strong className="font-semibold text-foreground">Session cookies</strong> —
                  deleted when you close your browser
                </li>
                <li>
                  <strong className="font-semibold text-foreground">Persistent cookies</strong> —
                  remain until they expire or you delete them
                </li>
              </ul>
              <p>
                The specific cookies we use may change as we improve the Products. Typical
                purposes are listed below.
              </p>
            </>
          ),
        },
        {
          title: "Where we use cookies",
          body: (
            <ul className="list-disc space-y-2 pl-5">
              <li>On the Flynk Up website and logged-in web experiences</li>
              <li>In connection with our apps where webviews or similar tech are used</li>
              <li>On pages that load our scripts or embeds, where applicable</li>
            </ul>
          ),
        },
        {
          title: "Types of cookies we use",
          subsections: [
            {
              title: "Essential / strictly necessary",
              body: (
                <p>
                  Required for core functions such as security, load balancing, authentication,
                  fraud prevention, and remembering choices needed to deliver the page you
                  requested. You cannot turn these off through our site without breaking the
                  Service.
                </p>
              ),
            },
            {
              title: "Functionality and customisation",
              body: (
                <p>
                  Remember preferences such as theme (light/dark), language, and UI state so
                  your experience stays consistent across visits.
                </p>
              ),
            },
            {
              title: "Analytics and performance",
              body: (
                <p>
                  Help us understand how people use Flynk Up — which pages or features are
                  used, error rates, and performance — so we can improve and improvise the
                  free Products. Where required by law, non-essential analytics cookies are
                  used only with appropriate consent or equivalent controls.
                </p>
              ),
            },
            {
              title: "Safety and security",
              body: (
                <p>
                  Help detect abusive automated traffic, protect accounts, and maintain the
                  integrity of login and API sessions.
                </p>
              ),
            },
          ],
        },
        {
          title: "Do other companies use cookies with Flynk Up?",
          body: (
            <p>
              Yes, in limited cases. Service providers (for example hosting, analytics, or
              security partners) may set or read cookies to help us operate and improve the
              Products. Those partners process data under contracts with us. Third-party
              sites you visit outside Flynk Up have their own cookie practices — review their
              policies separately.
            </p>
          ),
        },
        {
          title: "How you can control cookies",
          body: (
            <>
              <p>You can control cookies through:</p>
              <ul className="list-disc space-y-2 pl-5">
                <li>Browser settings — block or delete cookies (blocking essential cookies may break login)</li>
                <li>Device settings — limit ad/device identifiers and app tracking where the OS provides controls</li>
                <li>In-product settings — theme and similar preferences stored locally</li>
                <li>
                  Privacy requests — contact <LegalMail /> for questions about cookie-related
                  processing
                </li>
              </ul>
              <p>
                If you clear cookies, you may need to sign in again and re-select preferences.
              </p>
            </>
          ),
        },
        {
          title: "Changes to this Cookies Policy",
          body: (
            <p>
              We may update this Cookies Policy as our Products and cookie practices evolve.
              The effective date above shows the current version. Continued use after changes
              means you acknowledge the updated policy.
            </p>
          ),
        },
        {
          title: "Contact",
          body: (
            <p>
              Cookie and privacy questions: <LegalMail />. Related documents:{" "}
              <a href="/privacy" className="font-medium text-brand-red underline-offset-4 hover:underline">
                Privacy Policy
              </a>
              ,{" "}
              <a href="/privacy-center" className="font-medium text-brand-red underline-offset-4 hover:underline">
                Privacy Center
              </a>
              ,{" "}
              <a href="/terms" className="font-medium text-brand-red underline-offset-4 hover:underline">
                Terms of Service
              </a>
              .
            </p>
          ),
        },
      ]}
    />
  );
}
