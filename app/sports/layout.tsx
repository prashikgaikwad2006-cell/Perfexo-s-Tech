import type { Metadata } from "next";
import type { ReactNode } from "react";
import { buildMetadata } from "@/lib/seo/site";

export const metadata: Metadata = buildMetadata({
  title: "Sports Technologies & Athletic Engineering",
  description:
    "Explore Hawk-Eye ball tracking, semi-automated offside technology, smart sensor equipment and Formula 1 energy recovery systems.",
  path: "/sports",
});

export default function SportsLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
