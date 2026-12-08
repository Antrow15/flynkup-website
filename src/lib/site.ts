export const siteConfig = {
  name: "Flynk Up",
  shortName: "Flynkup",
  legalName: "Flynk Up",
  tagline: "Play · Share · Discover",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://flynkup.com",
  email: "admin@flynkup.com",
  supportEmail: "admin@flynkup.com",
  description:
    "Flynk Up is a social network for games — an endless feed of playable experiences with friends, chat, challenges, leaderboards, and a studio for creators.",
  companyBlurb:
    "Flynk Up builds social gaming products that turn discovery, play, and competition into one continuous experience for players and creators.",
  keywords: [
    "Flynk Up",
    "Flynkup",
    "social gaming",
    "playable feed",
    "mobile games social network",
    "challenge friends",
    "game leaderboards",
    "game studio",
    "HTML5 games",
    "play share discover",
  ],
} as const;
