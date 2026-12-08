import type { Metadata } from "next";
import LegalDoc from "@/components/LegalDoc";
import LegalMail from "@/components/LegalMail";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Full Terms of Service for ${siteConfig.name}: accounts, social gaming rules, violence and mature content, bans, fair play, user content, and liability.`,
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
            These Terms of Service (the “Terms”) are a binding legal agreement between you
            (“you”, “user”, or “player”) and {siteConfig.legalName} (“Flynk Up”, “we”, “us”,
            or “our”). They govern your access to and use of Flynk Up’s websites, mobile
            applications, software, APIs, features, games, social tools, and related
            products and services (collectively, the “Products” or “Services”).
          </p>
          <p>
            Flynk Up is a social network built around games: an endless playable feed,
            friends, messaging, challenges, leaderboards, profiles, and creator tools. Some
            games and user-generated content may depict violence, competition, fantasy
            combat, strong language, or other mature themes. By using the Products, you
            accept these Terms, our{" "}
            <a href="/privacy" className="font-medium text-brand-red underline-offset-4 hover:underline">
              Privacy Policy
            </a>
            , and our{" "}
            <a href="/cookies" className="font-medium text-brand-red underline-offset-4 hover:underline">
              Cookies Policy
            </a>
            .
          </p>
          <p>
            <strong className="font-semibold text-foreground">If you do not agree, do not use Flynk Up.</strong>{" "}
            These Terms supersede prior agreements on the same subject. Supplemental terms
            may apply to specific features; if they conflict with these Terms, the
            supplemental terms control for that feature only.
          </p>
          <p>
            Core Products are free to use unless we clearly state that an optional paid
            feature applies. Visit the{" "}
            <a href="/privacy-center" className="font-medium text-brand-red underline-offset-4 hover:underline">
              Privacy Center
            </a>{" "}
            for privacy materials and choices.
          </p>
        </>
      }
      sections={[
        {
          id: "definitions",
          title: "Definitions",
          body: (
            <ul className="list-disc space-y-2 pl-5">
              <li>
                <strong className="font-semibold text-foreground">“Content”</strong> means text,
                images, audio, video, games, code packages, comments, messages, profile
                information, metadata, and any other material available on or through the
                Products.
              </li>
              <li>
                <strong className="font-semibold text-foreground">“User Content”</strong> means
                Content you submit, upload, publish, transmit, or otherwise make available.
              </li>
              <li>
                <strong className="font-semibold text-foreground">“Game Content”</strong> means
                playable experiences in the feed or published through creator tools, including
                titles that may contain cartoon, fantasy, competitive, or realistic-looking
                violence and other mature themes.
              </li>
              <li>
                <strong className="font-semibold text-foreground">“Community Standards”</strong>{" "}
                means the rules in Section 7 and any published guidelines we issue for safety
                and conduct.
              </li>
              <li>
                <strong className="font-semibold text-foreground">“Ban”</strong> means a temporary
                or permanent restriction, suspension, or termination of access to some or all
                Products.
              </li>
            </ul>
          ),
        },
        {
          id: "eligibility",
          title: "Eligibility, age, and worldwide access",
          subsections: [
            {
              title: "Worldwide availability",
              body: (
                <p>
                  Flynk Up is offered worldwide where access is lawful. You are solely
                  responsible for complying with the laws of the country where you live or
                  from which you access the Services. We may restrict or refuse access in any
                  region for legal, safety, sanctions, or operational reasons.
                </p>
              ),
            },
            {
              title: "Minimum age",
              body: (
                <>
                  <p>
                    You must be at least <strong className="font-semibold text-foreground">13 years old</strong>,
                    or the higher minimum age required in your country, to create an account.
                    Where parental or guardian consent is required by law, you confirm that
                    consent has been obtained before registration or use.
                  </p>
                  <p>
                    If you are under the age of majority in your jurisdiction, you represent
                    that your parent or legal guardian has reviewed and agreed to these Terms
                    on your behalf.
                  </p>
                </>
              ),
            },
            {
              title: "Mature and violent Game Content",
              body: (
                <>
                  <p>
                    Some Game Content may include violence (combat, weapons, fighting,
                    destruction), horror themes, strong language, competitive aggression, or
                    other mature material. Such content is intended as entertainment within
                    games and social features — not as an instruction or encouragement to
                    commit real-world violence or harm.
                  </p>
                  <p>
                    We may apply age gates, content labels, warnings, or feature limits for
                    mature Game Content. You agree not to bypass those controls. Parents and
                    guardians are responsible for supervising minors’ use of the Products and
                    for deciding whether mature or violent games are appropriate.
                  </p>
                </>
              ),
            },
            {
              title: "Who may not use Flynk Up",
              body: (
                <ul className="list-disc space-y-2 pl-5">
                  <li>Anyone below the minimum eligible age</li>
                  <li>Anyone previously banned, where we have not granted written permission to return</li>
                  <li>Anyone prohibited from using the Products under applicable law</li>
                  <li>Anyone creating accounts to evade enforcement, scams, or abuse</li>
                </ul>
              ),
            },
          ],
        },
        {
          id: "free-service",
          title: "Free service; no paid app requirement",
          body: (
            <>
              <p>
                Flynk Up apps and core Services are free to use. There is no paid app purchase
                required to download, register, or access the main platform.
              </p>
              <p>
                Free access does not create any right to permanent features, specific games,
                uptime guarantees, or priority support. We may add, change, limit, or remove
                features at any time. If optional paid offerings are introduced later, they
                will be clearly disclosed and governed by additional terms before any charge
                applies.
              </p>
              <p>
                In exchange for free access, you agree that we may process data to operate,
                secure, personalize, measure, and improve the Products as described in the
                Privacy Policy and Cookies Policy.
              </p>
            </>
          ),
        },
        {
          id: "accounts",
          title: "Accounts, security, and accuracy",
          subsections: [
            {
              title: "Registration",
              body: (
                <p>
                  You must provide accurate, current information and keep it updated. You may
                  create only one personal account unless we expressly allow otherwise. Do not
                  impersonate others or misrepresent your identity or affiliation.
                </p>
              ),
            },
            {
              title: "Credentials and responsibility",
              body: (
                <p>
                  You are responsible for safeguarding your password and for all activity under
                  your account. Notify us immediately at <LegalMail /> if you suspect
                  unauthorized access. We may require identity or age verification and may
                  refuse or close accounts that fail verification.
                </p>
              ),
            },
            {
              title: "Account transfer",
              body: (
                <p>
                  You may not sell, rent, share, or transfer your account without our prior
                  written permission.
                </p>
              ),
            },
          ],
        },
        {
          id: "services",
          title: "The services we provide",
          body: (
            <p>
              Subject to these Terms, we provide social gaming Products that may include the
              following (features may vary by platform, region, or rollout stage):
            </p>
          ),
          subsections: [
            {
              title: "Playable feed and discovery",
              body: (
                <p>
                  An endless or scrolling feed of playable games and related recommendations
                  personalized using your activity, settings, and similar signals.
                </p>
              ),
            },
            {
              title: "Social graph and profiles",
              body: (
                <p>
                  Profiles, follows/friends, requests, public or private account settings, and
                  social discovery features.
                </p>
              ),
            },
            {
              title: "Messaging and communication",
              body: (
                <p>
                  Direct messages and related communication tools. Some chats may use
                  end-to-end encryption; see Section 10 and the Privacy Policy.
                </p>
              ),
            },
            {
              title: "Challenges, competition, and leaderboards",
              body: (
                <p>
                  Head-to-head challenges, rankings, scores, and competitive social features.
                  Rankings may be adjusted or reset for fairness, abuse, or technical reasons.
                </p>
              ),
            },
            {
              title: "Creator / Game Engine Studio tools",
              body: (
                <p>
                  Tools for creating, uploading, or publishing games and related assets into
                  the feed, subject to review, safety checks, and these Terms.
                </p>
              ),
            },
            {
              title: "Safety, integrity, and research systems",
              body: (
                <p>
                  Systems and teams that detect misuse, protect security, enforce bans, and
                  improve product quality through research, testing, and analytics.
                </p>
              ),
            },
          ],
        },
        {
          id: "game-content",
          title: "Game Content, violence, and entertainment disclaimers",
          subsections: [
            {
              title: "Nature of Game Content",
              body: (
                <p>
                  Games on Flynk Up may be created by us, partners, or users. Game Content can
                  include simulated violence, weapons, fighting, horror, competitive hostility,
                  fantasy harm, strong language, suggestive themes, or other mature elements.
                  Labels, age ratings, or warnings may not always appear before play; you
                  accept that risk when browsing a playable social feed.
                </p>
              ),
            },
            {
              title: "No real-world encouragement",
              body: (
                <p>
                  Depictions of violence or aggression in games are fictional entertainment
                  unless clearly marked otherwise as educational or documentary. You must not
                  treat Game Content as permission, guidance, or encouragement to threaten,
                  harm, or commit violence against any person or group in the real world.
                </p>
              ),
            },
            {
              title: "Health and wellbeing",
              body: (
                <p>
                  Take breaks while playing. If you have photosensitive epilepsy, motion
                  sensitivity, or similar conditions, consult a professional before using
                  visually intense games. We are not responsible for discomfort, injury, or
                  distress arising from ordinary use of entertainment Game Content, except
                  where liability cannot be excluded by law.
                </p>
              ),
            },
            {
              title: "Third-party and user-published games",
              body: (
                <p>
                  We do not guarantee that every game is appropriate for all ages or free of
                  offensive material. We may remove, age-restrict, demonetize (if applicable),
                  or ban distribution of Game Content that violates these Terms or law, but we
                  have no obligation to pre-screen all Content.
                </p>
              ),
            },
          ],
        },
        {
          id: "community-standards",
          title: "Community Standards and prohibited conduct (bans)",
          body: (
            <>
              <p>
                You agree not to do, attempt, or assist any of the following. Violation may
                result in content removal, feature limits, temporary Ban, permanent Ban,
                device/account blocks, forfeiture of progress or rankings, and reports to
                authorities.
              </p>
            </>
          ),
          subsections: [
            {
              title: "Illegal and harmful real-world conduct",
              body: (
                <ul className="list-disc space-y-2 pl-5">
                  <li>Any unlawful activity under applicable law</li>
                  <li>Real-world threats, stalking, harassment, extortion, or intimidation</li>
                  <li>Terrorism, violent extremism, or glorification of real-world violent crime</li>
                  <li>Child sexual exploitation or endangerment material of any kind (zero tolerance)</li>
                  <li>Trafficking, scams, fraud, phishing, or social-engineering attacks</li>
                  <li>Sale or promotion of illegal weapons, drugs, or regulated goods where prohibited</li>
                </ul>
              ),
            },
            {
              title: "Violence, gore, and dangerous Content outside allowed Game Content",
              body: (
                <>
                  <p>
                    Simulated violence inside labelled or ordinary entertainment games may be
                    allowed. The following are prohibited:
                  </p>
                  <ul className="list-disc space-y-2 pl-5">
                    <li>Graphic real-world gore, torture, or cruelty content shared as social posts or messages</li>
                    <li>Content that incites or instructs real-world violence or self-harm</li>
                    <li>Sexualized violence or non-consensual intimate imagery</li>
                    <li>Content that targets protected groups with violent hate</li>
                    <li>Uploading games whose primary purpose is to facilitate real-world harm</li>
                  </ul>
                </>
              ),
            },
            {
              title: "Hate, harassment, and abuse",
              body: (
                <ul className="list-disc space-y-2 pl-5">
                  <li>Hate speech or demeaning Content based on protected characteristics</li>
                  <li>Bullying, coordinated harassment, dogpiling, or doxxing</li>
                  <li>Unwanted sexual advances or sexual harassment</li>
                  <li>Impersonation intended to deceive or harm</li>
                </ul>
              ),
            },
            {
              title: "Sexual Content and minors",
              body: (
                <ul className="list-disc space-y-2 pl-5">
                  <li>Pornography or sexual services solicitation on the Products</li>
                  <li>Any sexual Content involving minors (fictional or non-fictional)</li>
                  <li>Grooming or attempts to contact minors for sexual purposes</li>
                </ul>
              ),
            },
            {
              title: "Fair play, cheating, and platform abuse",
              body: (
                <ul className="list-disc space-y-2 pl-5">
                  <li>Cheating, bots, macros, automation, or unauthorized client modification</li>
                  <li>Exploiting bugs for advantage and refusing to stop after notice</li>
                  <li>Leaderboard or challenge manipulation, win trading, or boost services</li>
                  <li>Scraping, harvesting, or bulk collecting data without written permission</li>
                  <li>Interfering with servers, APIs, or other users’ devices</li>
                  <li>Circumventing Ban, rate limits, age gates, or security controls</li>
                  <li>Creating multiple accounts to evade enforcement</li>
                </ul>
              ),
            },
            {
              title: "Spam, malware, and commercial misuse",
              body: (
                <ul className="list-disc space-y-2 pl-5">
                  <li>Spam, engagement farms, misleading redirects, or malware distribution</li>
                  <li>Unauthorized advertising, affiliate spam, or pyramid schemes</li>
                  <li>Misusing reporting, appeals, or support channels with false claims</li>
                </ul>
              ),
            },
            {
              title: "Intellectual property and privacy violations",
              body: (
                <ul className="list-disc space-y-2 pl-5">
                  <li>Uploading Content you do not have rights to use</li>
                  <li>Infringing copyrights, trademarks, or other IP</li>
                  <li>Sharing others’ personal data without authorization (doxxing)</li>
                </ul>
              ),
            },
          ],
        },
        {
          id: "moderation-bans",
          title: "Moderation, reporting, investigation, and Ban process",
          subsections: [
            {
              title: "Our enforcement rights",
              body: (
                <p>
                  We may review Content and accounts using automated systems and human review.
                  We may remove or restrict Content, limit features, reset scores, issue
                  warnings, impose temporary Bans, impose permanent Bans, or terminate accounts
                  at our reasonable discretion when we believe these Terms, Community
                  Standards, or law have been violated, or when needed to protect users or the
                  platform.
                </p>
              ),
            },
            {
              title: "Reporting",
              body: (
                <p>
                  If reporting tools exist in your region or product version, use them to flag
                  Content or conduct. You may also email <LegalMail />. Do not misuse reporting
                  tools.
                </p>
              ),
            },
            {
              title: "Investigations and cooperation",
              body: (
                <p>
                  We may preserve and review account data, logs, and Content as permitted by
                  law and our Privacy Policy when investigating abuse, cheating, or safety
                  risks. We may share information with law enforcement when we have a good
                  faith belief it is required or appropriate.
                </p>
              ),
            },
            {
              title: "Notices and appeals",
              body: (
                <p>
                  Where practical and lawful, we may notify you of enforcement actions and
                  offer a way to request review. We may omit notice when doing so could cause
                  harm, enable evasion, breach law, or compromise security. Appeal decisions
                  are final unless we choose to reopen a case.
                </p>
              ),
            },
            {
              title: "Effect of Ban",
              body: (
                <p>
                  During a Ban you must not access the Products through another account or
                  technical workaround. Progress, social connections, or virtual benefits may
                  be lost without compensation. Permanent Ban may include deletion of User
                  Content from public areas of the Products.
                </p>
              ),
            },
          ],
        },
        {
          id: "user-content-licence",
          title: "User Content licence and deletion",
          subsections: [
            {
              title: "Ownership",
              body: (
                <p>
                  You retain ownership of your User Content, subject to the licence below and
                  third-party rights.
                </p>
              ),
            },
            {
              title: "Licence you grant to Flynk Up",
              body: (
                <p>
                  By submitting User Content, you grant {siteConfig.legalName} a worldwide,
                  non-exclusive, royalty-free, transferable, sub-licensable licence to host,
                  store, use, reproduce, modify, adapt, publish, translate, create derivative
                  works from, distribute, publicly perform, and display that User Content for
                  operating, securing, promoting, researching, and improving the Products
                  (including personalization and safety systems). This licence continues for
                  as long as your User Content remains on our systems and as needed for the
                  purposes above, including backup and legal retention.
                </p>
              ),
            },
            {
              title: "Your warranties",
              body: (
                <p>
                  You warrant that you own or control all rights needed to grant this licence,
                  that your User Content does not violate law or these Terms, and that it does
                  not infringe others’ rights.
                </p>
              ),
            },
            {
              title: "Deletion",
              body: (
                <p>
                  You may delete certain User Content or your account through available
                  controls. Removal from public view may not be instant. Copies may remain in
                  backups, logs, moderation records, or others’ devices for a limited period.
                  Content may be retained longer for safety, legal compliance, dispute
                  resolution, or when shared into collective spaces you do not solely control.
                </p>
              ),
            },
          ],
        },
        {
          id: "messaging",
          title: "Messaging and end-to-end encryption",
          body: (
            <>
              <p>
                Some messaging features may use end-to-end encryption so message contents are
                readable only by participants. Even then, we may process metadata necessary to
                deliver messages (such as participant identifiers, timestamps, and delivery
                state), and we may take action on accounts based on reports, patterns of abuse,
                or legal process.
              </p>
              <p>
                Do not use messaging to commit crimes, harass others, share illegal Content,
                or evade Bans. Encryption does not exempt you from these Terms.
              </p>
            </>
          ),
        },
        {
          id: "ip",
          title: "Intellectual property; copyright complaints",
          subsections: [
            {
              title: "Flynk Up IP",
              body: (
                <p>
                  The Products, Flynk Up name and marks, software, designs, and our original
                  Content are owned by {siteConfig.legalName} or licensors. Except for the
                  limited right to use the Products under these Terms, no rights are granted.
                  You may not copy, reverse engineer, or exploit our IP except as allowed by
                  mandatory law or written permission.
                </p>
              ),
            },
            {
              title: "Copyright / IP notices",
              body: (
                <p>
                  If you believe Content on Flynk Up infringes your copyright or other IP,
                  send a notice to <LegalMail /> with: (a) your contact details; (b)
                  description of the work; (c) URL or in-app location of the allegedly
                  infringing material; (d) a statement of good-faith belief; (e) a statement
                  under penalty of perjury that the information is accurate and that you are
                  the owner or authorized agent; and (f) your physical or electronic signature.
                  We may remove Content and, for repeat infringers, Ban accounts.
                </p>
              ),
            },
          ],
        },
        {
          id: "third-parties",
          title: "Third-party services, stores, and links",
          body: (
            <p>
              The Products may link to or integrate third-party stores, SDKs, websites, ads
              (if ever introduced), payment processors, or games. Those services have their
              own terms and privacy policies. Flynk Up is not responsible for third-party
              content, outages, or practices outside our reasonable control. Your dealings
              with third parties are solely between you and them.
            </p>
          ),
        },
        {
          id: "software",
          title: "Software licence and updates",
          body: (
            <p>
              We grant you a personal, limited, revocable, non-exclusive, non-transferable
              licence to install and use our client software to access the Products in
              accordance with these Terms. You may not redistribute, rent, or create
              derivative works of the software except as allowed by open-source licences
              bundled with it. You consent to automatic updates that improve security or
              functionality.
            </p>
          ),
        },
        {
          id: "disclaimers",
          title: "Disclaimers",
          body: (
            <p>
              THE PRODUCTS ARE PROVIDED “AS IS” AND “AS AVAILABLE.” TO THE MAXIMUM EXTENT
              PERMITTED BY LAW, WE DISCLAIM ALL WARRANTIES, EXPRESS OR IMPLIED, INCLUDING
              MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, TITLE, AND NON-INFRINGEMENT.
              WE DO NOT WARRANT THAT THE PRODUCTS WILL BE UNINTERRUPTED, SECURE, OR
              ERROR-FREE, OR THAT GAME CONTENT WILL BE APPROPRIATE FOR EVERY USER. WE DO NOT
              CONTROL USER CONDUCT OR USER CONTENT AND ARE NOT LIABLE FOR OFFENSIVE, VIOLENT,
              OR UNLAWFUL MATERIAL POSTED BY OTHERS, EXCEPT WHERE LIABILITY CANNOT BE EXCLUDED.
            </p>
          ),
        },
        {
          id: "liability",
          title: "Limitation of liability",
          body: (
            <p>
              TO THE MAXIMUM EXTENT PERMITTED BY LAW, {siteConfig.legalName.toUpperCase()} AND
              ITS DIRECTORS, EMPLOYEES, PARTNERS, AND SUPPLIERS WILL NOT BE LIABLE FOR ANY
              INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, EXEMPLARY, OR PUNITIVE DAMAGES, OR
              ANY LOSS OF PROFITS, DATA, GOODWILL, OR OPPORTUNITY, ARISING OUT OF OR RELATED
              TO THESE TERMS OR THE PRODUCTS. BECAUSE CORE PRODUCTS ARE FREE, OUR TOTAL
              AGGREGATE LIABILITY FOR ANY CLAIM RELATING TO THE PRODUCTS IS LIMITED TO USD
              $50, EXCEPT WHERE APPLICABLE LAW PROHIBITS SUCH LIMITATION.
            </p>
          ),
        },
        {
          id: "indemnity",
          title: "Indemnity",
          body: (
            <p>
              You agree to defend, indemnify, and hold harmless {siteConfig.legalName} and its
              affiliates, officers, agents, and employees from and against any claims,
              damages, losses, and expenses (including reasonable legal fees) arising out of
              your User Content, your use of the Products, your violation of these Terms, or
              your violation of any law or third-party rights.
            </p>
          ),
        },
        {
          id: "termination",
          title: "Suspension, termination, and survival",
          body: (
            <>
              <p>
                You may stop using the Products and delete your account at any time. We may
                suspend or terminate access as described in the Ban provisions, for inactivity,
                for legal reasons, or if we discontinue the Products.
              </p>
              <p>
                Sections that by nature should survive termination will survive, including
                licences already exercised, Community Standards enforcement records where
                retained, IP ownership, disclaimers, liability limits, indemnity, and dispute
                terms.
              </p>
            </>
          ),
        },
        {
          id: "changes",
          title: "Changes to these Terms",
          body: (
            <p>
              We may update these Terms to reflect product, safety, or legal changes. We will
              post the updated Terms with a revised effective date and may provide additional
              notice where required. Continued use after the effective date constitutes
              acceptance. If you do not agree, you must stop using the Products and delete
              your account.
            </p>
          ),
        },
        {
          id: "disputes",
          title: "Governing law and disputes",
          body: (
            <p>
              If you are a consumer, mandatory laws of your country of residence may apply and
              you may bring claims in courts there as required by those laws. Otherwise, these
              Terms are governed by the laws applicable to {siteConfig.legalName}’s primary
              place of business, without regard to conflict-of-law rules, and exclusive venue
              lies in courts with jurisdiction there, except where mandatory law provides
              otherwise. Nothing in these Terms limits non-waivable consumer rights.
            </p>
          ),
        },
        {
          id: "misc",
          title: "Miscellaneous",
          body: (
            <ul className="list-disc space-y-2 pl-5">
              <li>
                <strong className="font-semibold text-foreground">Entire agreement.</strong> These
                Terms, Privacy Policy, and Cookies Policy are the entire agreement for use of
                the Products.
              </li>
              <li>
                <strong className="font-semibold text-foreground">Severability.</strong> If a
                clause is unenforceable, it will be modified to the minimum extent necessary or
                severed; the remainder stays in force.
              </li>
              <li>
                <strong className="font-semibold text-foreground">No waiver.</strong> Failure to
                enforce a provision is not a waiver.
              </li>
              <li>
                <strong className="font-semibold text-foreground">Assignment.</strong> You may not
                assign these Terms without our consent. We may assign them in a merger,
                acquisition, or asset sale.
              </li>
              <li>
                <strong className="font-semibold text-foreground">No third-party beneficiaries.</strong>{" "}
                Except as expressly stated, these Terms create no third-party beneficiary rights.
              </li>
              <li>
                <strong className="font-semibold text-foreground">Feedback.</strong> We may use
                feedback without restriction or compensation.
              </li>
              <li>
                <strong className="font-semibold text-foreground">Language.</strong> If these Terms
                are translated, the English version controls unless local law requires otherwise.
              </li>
            </ul>
          ),
        },
        {
          id: "contact",
          title: "Contact and related policies",
          body: (
            <>
              <p>
                Legal, Ban appeals, safety, and Terms questions: <LegalMail />.
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-5">
                <li>
                  <a href="/privacy-center" className="font-medium text-brand-red underline-offset-4 hover:underline">
                    Privacy Center
                  </a>
                </li>
                <li>
                  <a href="/privacy" className="font-medium text-brand-red underline-offset-4 hover:underline">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="/cookies" className="font-medium text-brand-red underline-offset-4 hover:underline">
                    Cookies Policy
                  </a>
                </li>
              </ul>
            </>
          ),
        },
      ]}
    />
  );
}
