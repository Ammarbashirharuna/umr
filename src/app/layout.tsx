import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { siteConfig } from "@/lib/site";

// Self-hosted so builds never depend on reaching Google Fonts.
const montserrat = localFont({
  src: [
    { path: "./fonts/Montserrat-Variable.woff2", style: "normal", weight: "100 900" },
    { path: "./fonts/Montserrat-Variable-Italic.woff2", style: "italic", weight: "100 900" },
  ],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "UMR Global Ventures | Import & Export from China",
    template: "%s | UMR Global Ventures",
  },
  description: siteConfig.description,
  keywords: [
    "import from China",
    "export",
    "sourcing agent China",
    "product sourcing",
    "quality inspection",
    "freight forwarding",
    "UMR Global Ventures",
  ],
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    title: "UMR Global Ventures | Import & Export from China",
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: "UMR Global Ventures | Import & Export from China",
    description: siteConfig.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        suppressHydrationWarning
        className={`${montserrat.variable} antialiased`}
      >
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-brand-green focus:px-5 focus:py-2 focus:text-sm focus:font-semibold focus:text-brand-black"
        >
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
