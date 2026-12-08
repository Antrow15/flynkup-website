import { siteConfig } from "@/lib/site";

export default function LegalMail() {
  return (
    <a
      href={`mailto:${siteConfig.email}`}
      className="font-medium text-brand-red underline-offset-4 hover:underline"
    >
      {siteConfig.email}
    </a>
  );
}
