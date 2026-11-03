import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SearchModal } from "@/components/SearchModal";
import { TechProvider } from "@/context/TechContext";
import { IntroGate } from "@/components/IntroGate";

export const metadata: Metadata = {
  title: "PERFEXO'S TECH — A Global Technology Encyclopedia",
  description:
    "Created & Founded by Gaikwad Prashik. Explore, understand, and classify technologies across human history, from ancient civil engineering to emerging quantum computing and interstellar propulsion.",
  keywords: [
    "Technology Encyclopedia",
    "Gaikwad Prashik",
    "Ancient Technologies",
    "Modern Engineering",
    "Aerospace",
    "Robotics",
    "Artificial Intelligence",
    "Biotechnology",
    "Energy Systems",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400;1,600&family=IBM+Plex+Mono:wght@300;400;500;600&family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#050505] text-[#FFFFFF] min-h-screen flex flex-col font-sans antialiased selection:bg-white selection:text-black">
        <TechProvider>
          <IntroGate>
            <Navbar />
            <main className="flex-grow">{children}</main>
            <Footer />
            <SearchModal />
          </IntroGate>
        </TechProvider>
      </body>
    </html>
  );
}
