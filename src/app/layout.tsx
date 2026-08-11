import type { Metadata, Viewport } from "next";

import { Footer } from "@/components/site/Footer";
import { Nav } from "@/components/site/Nav";
import { Toaster } from "@/components/ui/sonner";
import { PageTransitionProvider } from "@/components/site/PageTransitionProvider";
import "../styles.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.thecomridge.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "The Comridge — From Visibility to Revenue",
    template: "%s — The Comridge",
  },
  description:
    "The Comridge is a growth, distribution, and digital commerce partner helping emerging brands scale.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "The Comridge — From Visibility to Revenue",
    description:
      "Growth, distribution & digital commerce for emerging brands. Building brands. Driving sales. Creating growth.",
    url: "/",
    siteName: "The Comridge",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Comridge — From Visibility to Revenue",
    description:
      "Growth, distribution & digital commerce for emerging brands. Building brands. Driving sales. Creating growth.",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0c",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Instrument+Sans:ital,wght@0,400..700;1,400..700&family=Outfit:wght@300;400;500;600;700;800;900&family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
        />
      </head>
      <body>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[99999] focus:px-6 focus:py-3 focus:bg-[#b7ff33] focus:text-[#0a0a0c] focus:font-bold focus:rounded-full focus:shadow-2xl"
        >
          Skip to main content
        </a>
        <PageTransitionProvider>
          <div className="relative min-h-screen bg-background text-foreground">
            <Nav />
            <main id="main-content" className="min-h-screen">{children}</main>
            <Footer />
            <Toaster />
          </div>
        </PageTransitionProvider>
      </body>
    </html>
  );
}