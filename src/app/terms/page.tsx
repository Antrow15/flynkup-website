import type { Metadata } from "next";
import LegalDoc from "@/components/LegalDoc";
import LegalMail from "@/components/LegalMail";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms of Service for ${siteConfig.name} — free social gaming apps, websites, and related products.`,
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalDoc
      eyebrow="Agreements"
      title="Terms of Service"
      effectiveDate="1 January 2025"
      overview={
        <>
          <p>
            {siteConfig.legalName} (“Flynk Up”, “we”, “us”, or “our”) builds technologies
            and services that enable people to play games together, share moments, and
            discover new experiences. These Terms of Service (the “Terms”) govern your
            access to and use of the Flynk Up website, apps, features, software, APIs,
            and related products (the “Products”), except where we expressly state that
            separate terms apply.
          </p>
          <p>
            These Terms constitute a binding agreement between you and {siteConfig.legalName}.
            If you do not agree, do not access or use Flynk Up.
          </p>
          <p>
            These Terms make up the entire agreement between you and us regarding your use
            of the Products. They supersede any prior agreements on the same subject.
          </p>
          <p>
            We do not charge you to use Flynk Up or the core Products covered by these Terms,
            unless we clearly state otherwise for an optional feature. Flynk Up is free to
            use. By using the Products, you agree that we may collect and use data as
            described in our{" "}
            <a href="/privacy" className="font-medium text-brand-red underline-offset-4 hover:underline">
              Privacy Policy
            </a>{" "}
            and{" "}
            <a href="/cookies" className="font-medium text-brand-red underline-offset-4 hover:underline">
              Cookies Policy
            </a>{" "}
            to operate, secure, personalize, and improve the service.
          </p>
          <p>
            Visit the{" "}
            <a href="/privacy-center" className="font-medium text-brand-red underline-offset-4 hover:underline">
              Privacy Center
            </a>{" "}
            any time for privacy materials and choices.
          </p>
        </>
      }
      sections={[
        {
          title: "The services we provide",
          body: (
            <p>
              Our mission is to make play social — an endless feed of games with friends,
              chat, challenges, leaderboards, and tools for creators. To advance that
              mission, we provide the Products and services described below.
            </p>
          ),
          subsections: [
            {
              title: "Provide a personalised play experience",
              body: (
                <p>
                  Your experience on Flynk Up can differ from others: the games you see in
                  the feed, recommendations, friends suggestions, challenges, and studio
                  tools. We may use data about connections you make, settings you choose,
                  and what you play, share, and do on the Products to personalise that
                  experience and improve the product.
                </p>
              ),
            },
            {
              title: "Connect you with people and creators",
              body: (
                <p>
                  We help you find and connect with friends, creators, and communities.
                  We may use data to suggest people to follow, games to try, challenges to
                  join, or creators to discover. Stronger ties make better play communities.
                </p>
              ),
            },
            {
              title: "Help you express yourself and compete",
              body: (
                <p>
                  You can play games in the feed, message friends, share wins, send
                  challenges, climb leaderboards, update your profile, and (as features
                  roll out) create or publish games through Game Engine Studio. New
                  expression and competition features may be added over time.
                </p>
              ),
            },
            {
              title: "Promote safety, security and integrity",
              body: (
                <>
                  <p>
                    People will only build community on Flynk Up if they feel safe. We work
                    to maintain the security, availability, authenticity, integrity, and
                    confidentiality of our Products. We may use human review and technical
                    systems to detect misuse, harmful conduct, cheating, spam, and policy
                    violations.
                  </p>
                  <p>
                    If we learn of content or conduct that violates these Terms or creates
                    risk, we may notify you, remove content, restrict features, disable an
                    account, preserve evidence, or contact law enforcement where appropriate.
                    We may access, preserve, use, and share information where we have a good
                    faith belief that it is required or permitted by law.
                  </p>
                </>
              ),
            },
            {
              title: "Use and develop technology to improve the Products",
              body: (
                <p>
                  We use and develop technologies — including analytics, ranking, safety
                  systems, and machine learning where applicable — so people can use Flynk Up
                  reliably worldwide. We research ways to make services better by analysing
                  how people use the Products, testing features, and troubleshooting issues.
                  Our Privacy Policy explains how data supports that research and improvement.
                </p>
              ),
            },
            {
              title: "Ensure worldwide access",
              body: (
                <p>
                  To operate a global free service, we may transfer, store, and process
                  content and data on infrastructure in multiple countries, including outside
                  your country of residence. That global infrastructure is necessary to
                  provide Flynk Up. Eligibility and access are described in Section 3.
                </p>
              ),
            },
          ],
        },
        {
          title: "How the free service works",
          body: (
            <>
              <p>
                Flynk Up apps and core Products are free to use. There is no paid app
                purchase required to download, register, or access the main platform.
              </p>
              <p>
                Free access does not guarantee permanent features, uninterrupted uptime, or
                paid support. We may change, limit, or discontinue features. If we ever
                introduce optional paid offerings, they will be clearly labelled and subject
                to additional terms before any charge applies.
              </p>
              <p>
                In exchange for free access, you agree that we may process personal and
                usage data to provide, protect, personalize, measure, and improve the
                Products, as detailed in the Privacy Policy and Cookies Policy.
              </p>
            </>
          ),
        },
        {
          title: "Your commitments to Flynk Up and our community",
          body: (
            <p>
              We provide these services to help advance our mission. In exchange, you must
              make the commitments below.
            </p>
          ),
          subsections: [
            {
              title: "Who can use Flynk Up (worldwide)",
              body: (
                <>
                  <p>
                    Flynk Up is offered worldwide where access is lawful. You are responsible
                    for complying with local laws that apply to you.
                  </p>
                  <p>You must:</p>
                  <ul className="list-disc space-y-2 pl-5">
                    <li>Provide accurate information about yourself</li>
                    <li>Create only your own account for personal use (unless we approve otherwise)</li>
                    <li>Not share your password or transfer your account without our permission</li>
                    <li>Meet the minimum age required in your country (at least 13, or higher if local law requires)</li>
                  </ul>
                  <p>You cannot use Flynk Up if:</p>
                  <ul className="list-disc space-y-2 pl-5">
                    <li>You are under the minimum eligible age</li>
                    <li>We previously disabled your account for violations and have not granted permission to return</li>
                    <li>You are prohibited from receiving our Products under applicable laws</li>
                  </ul>
                </>
              ),
            },
            {
              title: "What you can share and do",
              body: (
                <>
                  <p>
                    You agree not to engage in (or help others engage in) the conduct below:
                  </p>
                  <ul className="list-disc space-y-2 pl-5">
                    <li>Anything that violates these Terms, the Privacy Policy, Cookies Policy, or other policies that apply</li>
                    <li>Unlawful, misleading, discriminatory, fraudulent, or harmful activity</li>
                    <li>Sharing content you do not have the rights to share</li>
                    <li>Infringing intellectual property or other rights</li>
                    <li>Uploading malware, sending spam, or impairing the integrity or operation of the Products</li>
                    <li>Cheating, botting, exploiting bugs, or manipulating leaderboards and challenges</li>
                    <li>Accessing or collecting data using automated means without our prior permission</li>
                    <li>Proxying, phishing, or misappropriating credentials or tokens</li>
                    <li>Circumventing technological measures that control access to the Products</li>
                    <li>Misusing reporting or appeals channels with fraudulent or groundless reports</li>
                  </ul>
                  <p>
                    We can remove or restrict content and suspend or disable accounts for
                    conduct that violates these provisions.
                  </p>
                </>
              ),
            },
            {
              title: "The permissions you give us",
              body: (
                <>
                  <p>
                    <strong className="font-semibold text-foreground">Your content.</strong>{" "}
                    You retain ownership of intellectual property rights in content you create
                    and share. Nothing in these Terms takes away those ownership rights.
                  </p>
                  <p>
                    <strong className="font-semibold text-foreground">Licence to Flynk Up.</strong>{" "}
                    When you share, post, upload, or otherwise provide content on or through
                    the Products, you grant us a non-exclusive, transferable, sub-licensable,
                    royalty-free, worldwide licence to host, use, distribute, modify, run,
                    copy, publicly perform or display, translate, and create derivative works
                    of that content — solely to provide, promote, secure, and improve the
                    Products (including research and product improvisation).
                  </p>
                  <p>
                    <strong className="font-semibold text-foreground">Deleting content.</strong>{" "}
                    You may delete certain content or your account through available controls.
                    Deletion from active systems may take time; residual copies may remain in
                    backups for a limited period. Content may be retained longer where needed
                    for safety, legal compliance, dispute resolution, or where others still
                    lawfully hold a copy under this licence.
                  </p>
                  <p>
                    <strong className="font-semibold text-foreground">Software updates.</strong>{" "}
                    If you download our apps or software, you give us permission to download
                    and install updates where available.
                  </p>
                </>
              ),
            },
            {
              title: "Limits on using our intellectual property",
              body: (
                <p>
                  Flynk Up names, logos, brand assets, software, designs, and related materials
                  are owned by {siteConfig.legalName} or its licensors. You receive only a
                  limited, revocable right to use the Products as permitted by these Terms.
                  You must not modify, reverse-engineer, or extract source code except where
                  an exception applies under mandatory law. We reserve all rights not
                  expressly granted.
                </p>
              ),
            },
          ],
        },
        {
          title: "Additional provisions",
          subsections: [
            {
              title: "Updating our Terms",
              body: (
                <p>
                  We may update these Terms to reflect product changes, safety needs, or law.
                  We will post the updated Terms with a revised effective date. Where required,
                  we may also provide additional notice. Continued use after updates take
                  effect means you accept the revised Terms. If you do not agree, stop using
                  the Products and delete your account.
                </p>
              ),
            },
            {
              title: "Account suspension or termination",
              body: (
                <>
                  <p>
                    If we determine that you have clearly, seriously, or repeatedly breached
                    these Terms or related policies, we may suspend or permanently disable
                    access and delete your account. We may also act where required by law, or
                    if an account is unused for an extended period, unconfirmed, or compromised.
                  </p>
                  <p>
                    You may stop using Flynk Up and delete your account at any time. Provisions
                    that by nature should survive (including licences already exercised,
                    liability limits, and dispute terms) will survive termination.
                  </p>
                </>
              ),
            },
            {
              title: "Limits on liability",
              body: (
                <p>
                  The Products are provided “as is.” To the fullest extent permitted by law,
                  we disclaim all warranties, express or implied, including merchantability,
                  fitness for a particular purpose, title, and non-infringement. We do not
                  control what other people do or say. To the fullest extent permitted by law,
                  we are not liable for lost profits, data, or consequential, special,
                  indirect, exemplary, punitive, or incidental damages. Because core Products
                  are free, our aggregate liability for claims relating to the Products is
                  limited to USD $50, except where liability cannot be limited by law.
                </p>
              ),
            },
            {
              title: "Disputes",
              body: (
                <p>
                  If you are a consumer, the laws of the country where you reside may apply
                  to claims you bring against us, and you may bring those claims in a court
                  with jurisdiction there where required by law. In other cases, these Terms
                  are governed by the laws applicable to {siteConfig.legalName}’s primary
                  place of business, without regard to conflict-of-law rules, and disputes
                  shall be resolved in courts with jurisdiction there, except where mandatory
                  law provides otherwise.
                </p>
              ),
            },
            {
              title: "Miscellaneous",
              body: (
                <>
                  <ul className="list-disc space-y-2 pl-5">
                    <li>
                      <strong className="font-semibold text-foreground">Severability.</strong>{" "}
                      If any portion is unenforceable, it will be modified to the minimum
                      extent necessary or severed; the rest remains in effect.
                    </li>
                    <li>
                      <strong className="font-semibold text-foreground">No waiver.</strong>{" "}
                      Failure to enforce a provision is not a waiver.
                    </li>
                    <li>
                      <strong className="font-semibold text-foreground">No transfer by you.</strong>{" "}
                      You may not transfer rights or obligations without our consent. We may
                      assign these Terms in connection with a merger, acquisition, or sale of
                      assets.
                    </li>
                    <li>
                      <strong className="font-semibold text-foreground">Feedback.</strong>{" "}
                      We may use feedback without restriction or compensation.
                    </li>
                    <li>
                      <strong className="font-semibold text-foreground">Related policies.</strong>{" "}
                      The Privacy Policy, Cookies Policy, and Privacy Center materials apply
                      alongside these Terms.
                    </li>
                  </ul>
                </>
              ),
            },
          ],
        },
        {
          title: "Other terms and policies that may apply",
          body: (
            <>
              <ul className="list-disc space-y-2 pl-5">
                <li>
                  <a href="/privacy" className="font-medium text-brand-red underline-offset-4 hover:underline">
                    Privacy Policy
                  </a>{" "}
                  — how we collect and use personal data
                </li>
                <li>
                  <a href="/cookies" className="font-medium text-brand-red underline-offset-4 hover:underline">
                    Cookies Policy
                  </a>{" "}
                  — cookies and similar technologies
                </li>
                <li>
                  <a href="/privacy-center" className="font-medium text-brand-red underline-offset-4 hover:underline">
                    Privacy Center
                  </a>{" "}
                  — hub for privacy materials and choices
                </li>
              </ul>
              <p className="mt-4">
                Questions about these Terms: <LegalMail />.
              </p>
            </>
          ),
        },
      ]}
    />
  );
}
