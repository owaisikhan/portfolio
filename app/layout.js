import { Inter_Tight, Instrument_Serif } from "next/font/google";
import "./_styles/globals.css";
import SiteChrome from "@/app/_components/layout/SiteChrome";
import Navbar from "@/app/_components/layout/Navbar";
import Footer from "@/app/_components/layout/Footer";
import { siteConfig } from "@/app/_lib/siteConfig";

const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-inter-tight",
  display: "swap",
});

const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-instrument",
  display: "swap",
});

export const metadata = {
  title: {
    default: `${siteConfig.name} — ${siteConfig.role}`,
    template: `%s — ${siteConfig.name}`,
  },
  description: siteConfig.intro,
  openGraph: {
    title: `${siteConfig.name} — ${siteConfig.role}`,
    description: siteConfig.tagline,
    type: "website",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#08080a",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${interTight.variable} ${instrument.variable}`}>
      <head>
        {/*
          globals.css pre-hides every [data-reveal] element so GSAP can fade it
          in without a flash. Without JS those elements would never be revealed,
          so put them back — a visitor with scripts off gets a static page
          rather than a blank one.
        */}
        <noscript>
          <style>{`[data-reveal],[data-reveal-child]{opacity:1 !important;}`}</style>
        </noscript>
      </head>
      <body className="antialiased">
        <SiteChrome navbar={<Navbar />} footer={<Footer />}>
          {children}
        </SiteChrome>
      </body>
    </html>
  );
}
