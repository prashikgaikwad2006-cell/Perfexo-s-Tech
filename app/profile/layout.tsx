import type { Metadata } from "next";
import type { ReactNode } from "react";
import { buildMetadata } from "@/lib/seo/site";

// Profile pages contain private account information.
export const metadata: Metadata = buildMetadata({
  title: "Your Profile",
  description: "Your PERFEXO account, progress and achievements.",
  path: "/profile",
  index: false,
});

export default function ProfileLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
