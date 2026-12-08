import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SearchModal } from "@/components/SearchModal";
import { StructuredData } from "@/components/StructuredData";
import { TechProvider } from "@/context/TechContext";
import { IntroGate } from "@/components/IntroGate";
import { siteConfig } from "@/lib/seo/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  // buildMetadata() already produces the full title on child routes;
  // no template here to avoid a duplicated suffix.
  title: "PERFEXO'S TECH — A Global Technology Encyclopedia",
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.creator }],
  creator: siteConfig.creator,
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
  alternates: { canonical: "/" },
  openGraph: {
    type: siteConfig.type,
    locale: siteConfig.locale,
    url: `${siteConfig.url}/`,
    siteName: siteConfig.name,
    title: `${siteConfig.name} — A Global Technology Encyclopedia`,
    description: siteConfig.description,
    images: [
      {
        url: siteConfig.image,
        width: 1200,
        height: 630,
        alt: siteConfig.tagline,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — A Global Technology Encyclopedia`,
    description: siteConfig.description,
    images: [siteConfig.image],
  },
  robots: { index: true, follow: true },
};

const siteSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteConfig.url}/#organization`,
      name: siteConfig.name,
      url: siteConfig.url,
      founder: { "@type": "Person", name: siteConfig.creator },
      description: siteConfig.description,
    },
    {
      "@type": "WebSite",
      "@id": `${siteConfig.url}/#website`,
      url: siteConfig.url,
      name: siteConfig.name,
      description: siteConfig.description,
      inLanguage: "en",
      publisher: { "@id": `${siteConfig.url}/#organization` },
    },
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
        <meta name="google-adsense-account" content="ca-pub-5858038114623353" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400;1,600&family=IBM+Plex+Mono:wght@300;400;500;600&family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#050505] text-[#FFFFFF] min-h-screen flex flex-col font-sans antialiased selection:bg-white selection:text-black">
        <StructuredData data={siteSchema} />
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
