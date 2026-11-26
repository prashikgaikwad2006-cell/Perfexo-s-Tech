import type { Metadata } from "next";
import type { ReactNode } from "react";
import { buildMetadata } from "@/lib/seo/site";

export const metadata: Metadata = buildMetadata({
  title: "About PERFEXO'S TECH",
  description:
    "Learn about PERFEXO'S TECH, a global technology encyclopedia created and founded by Gaikwad Prashik.",
  path: "/about",
});

export default function AboutLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
