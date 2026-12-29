import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import { MotionConfig } from "motion/react";
import { restaurantConfig } from "@/config/restaurant.config";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: restaurantConfig.colors.background,
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(restaurantConfig.seo.siteUrl),
  title: restaurantConfig.seo.title,
  description: restaurantConfig.seo.description,
  keywords: restaurantConfig.seo.keywords,
  openGraph: {
    title: restaurantConfig.seo.title,
    description: restaurantConfig.seo.description,
    type: "website",
    locale: "en_IN",
    siteName: restaurantConfig.name,
    images: [
      {
        url: restaurantConfig.seo.ogImage,
        width: 1200,
        height: 630,
        alt: restaurantConfig.hero.imageAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: restaurantConfig.seo.title,
    description: restaurantConfig.seo.description,
    images: [restaurantConfig.seo.ogImage],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { colors } = restaurantConfig;

  return (
    <html lang="en" className={`${cormorant.variable} ${jakarta.variable}`}>
      <body
        suppressHydrationWarning
        style={
          {
            "--brand-bg": colors.background,
            "--brand-surface": colors.surface,
            "--brand-surface-elevated": colors.surfaceElevated,
            "--brand-fg": colors.foreground,
            "--brand-muted": colors.muted,
            "--brand-accent": colors.accent,
            "--brand-accent-hover": colors.accentHover,
            "--brand-border": colors.border,
          } as React.CSSProperties
        }
        className="min-h-screen bg-background text-foreground antialiased"
      >
        <MotionConfig reducedMotion="user">{children}</MotionConfig>
      </body>
    </html>
  );
}
