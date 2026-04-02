import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { CookieBanner } from "@/components/layout/CookieBanner";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { ScrollAnimations } from "@/components/effects/ScrollAnimations";
import { SITE_NAME, SITE_TAGLINE, SITE_URL } from "@/lib/constants";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — Digital Marketing, Web Development & Consulting`,
    template: `%s | ${SITE_NAME}`,
  },
  description: `${SITE_TAGLINE} Data-driven marketing, web and app development, and consulting for ambitious businesses.`,
  openGraph: {
    type: "website",
    locale: "en_AE",
    siteName: SITE_NAME,
    title: `${SITE_NAME} — Digital Marketing, Web Development & Consulting`,
    description: SITE_TAGLINE,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} — Digital Marketing, Web Development & Consulting`,
    description: SITE_TAGLINE,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className={`${inter.className} min-h-screen flex flex-col`}>
        <SiteHeader />
        <div className="flex-1 flex flex-col">{children}</div>
        <SiteFooter />
        <CookieBanner />
        <ScrollAnimations />
      </body>
    </html>
  );
}
