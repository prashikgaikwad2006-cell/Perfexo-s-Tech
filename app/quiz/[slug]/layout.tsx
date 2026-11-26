import type { Metadata } from "next";
import type { ReactNode } from "react";
import { buildMetadata } from "@/lib/seo/site";

export const metadata: Metadata = buildMetadata({
  title: "Technology Quiz",
  description: "Test your technology knowledge on PERFEXO'S TECH.",
  path: "/quiz",
  index: false,
});

export default function QuizLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
