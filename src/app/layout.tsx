import type { Metadata, Viewport } from "next";
import { Archivo, Geist_Mono } from "next/font/google";
import "./globals.css";
import "./creative.css";
import "./premium.css";
import "./mobile.css";
import "./enhance.css";
import "./pages.css";
import Header from "@/components/Header";
import SiteFooter from "@/components/SiteFooter";
import MotionGate from "@/components/MotionGate";
import ScanCursor from "@/components/ScanCursor";

// Archivo for everything: wide axis for headlines (automotive, engineered), normal width for body. Geist Mono for data and labels.
const archivo = Archivo({ variable: "--font-display", subsets: ["latin"], axes: ["wdth"] });
const mono = Geist_Mono({ variable: "--font-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: "PDI Pro | New car pre-delivery inspection in Hyderabad", template: "%s | PDI Pro" },
  description:
    "Independent 150+ point pre-delivery inspection at your dealership in Hyderabad. Photo report in 2 hours, from ₹999. Book on WhatsApp.",
  openGraph: {
    title: "PDI Pro | Check your new car before you sign",
    description: "Independent 150+ point pre-delivery inspection in Hyderabad. From ₹999.",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#08090B" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${archivo.variable} ${mono.variable}`}>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Header />
        {children}
        <SiteFooter />
        <MotionGate />
        <ScanCursor />
      </body>
    </html>
  );
}
