import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileQuickbar from "@/components/MobileQuickbar";
import { site } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Care Associate | Trusted hospital assistance for patients and families",
    template: "%s | Care Associate",
  },
  description:
    "Book hospital assistance for queues, reports, prescribed medicine pickup, paperwork and ambulance arrangements from Care Associate.",
  openGraph: {
    siteName: site.name,
    type: "website",
    locale: "en_IN",
  },
  themeColor: "#0F4C8A",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen pb-16 md:pb-0">
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-3 focus:py-2">
          Skip to main content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <MobileQuickbar />
      </body>
    </html>
  );
}
