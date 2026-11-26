import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy | PERFEXO'S TECH",
  description: "How PERFEXO'S TECH handles account, activity and local browser data.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro="Last updated 26 November 2026. This policy explains what PERFEXO'S TECH stores and why. The encyclopedia can be read without an account."
      sections={[
        {
          heading: "Information we collect",
          paragraphs: [
            "If you create an account, Supabase Auth stores your email address and account credentials. Your profile may include a username and avatar URL that you choose.",
            "When you are signed in, activity such as articles read, quiz attempts, daily claims, game sessions and XP transactions is stored to provide progression. Bookmarks and locally edited content remain in your browser's localStorage and are not uploaded.",
          ],
        },
        {
          heading: "How information is used",
          paragraphs: [
            "Information is used to calculate levels, streaks, achievements and leaderboard eligibility, and to prevent reward abuse. Rewards are always calculated on the server; client-supplied XP or coin values are never trusted.",
            "When ASK PERFEXO is configured, questions you submit are sent to the configured AI provider from our server. Provider API keys are never exposed to the browser. Usage counts are stored for rate limiting and quotas.",
          ],
        },
        {
          heading: "Sharing and service providers",
          paragraphs: [
            "We do not sell personal information. Hosting is provided by Vercel; authentication and database services are provided by Supabase. These providers process data on our behalf.",
            "There are currently no advertisements, advertising networks, analytics trackers, subscriptions or payment processors on this website.",
          ],
        },
        {
          heading: "Cookies and your choices",
          paragraphs: [
            "Session cookies are httpOnly and managed by Supabase SSR. You can sign out at any time, clear browser localStorage to remove local bookmarks, and request account deletion using the contact page.",
          ],
        },
        {
          heading: "Children and changes",
          paragraphs: [
            "The encyclopedia is intended for general audiences and is not directed at children under 13. We may update this policy as features are added; the date above will change when we do.",
          ],
        },
      ]}
    />
  );
}
