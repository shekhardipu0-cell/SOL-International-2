import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SiteBackground from "@/components/SiteBackground";
import IntroSplash from "@/components/IntroSplash";
import RevealOnScroll from "./RevealOnScroll";

export const metadata: Metadata = {
  title: "SOL International (Pvt) Ltd. — Pharmaceutical, Nutraceutical & Industrial Sourcing",
  description:
    "SOL International connects Bangladeshi manufacturers with globally reputed principals — APIs, excipients, nutraceutical ingredients and industrial chemicals, fully CAS & HS documented, since 2007.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=IBM+Plex+Sans:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
        <link rel="icon" href="/logo.png" />
      </head>
      <body>
        <IntroSplash />
        <SiteBackground />
        <RevealOnScroll />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
