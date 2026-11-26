import type { Metadata } from "next";
import type { ReactNode } from "react";
import { buildMetadata } from "@/lib/seo/site";

export const metadata: Metadata = buildMetadata({
  title: "Compare Technologies",
  description:
    "Compare technologies side by side across mechanism, components, applications, advantages and limitations.",
  path: "/compare",
});

export default function CompareLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
