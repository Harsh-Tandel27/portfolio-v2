import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { site } from "@/data/site";
import { UIProvider } from "@/context/UIContext";

const serif = Instrument_Serif({ weight: "400", style: ["normal", "italic"], subsets: ["latin"], variable: "--font-serif" });
const sans = Inter({ subsets: ["latin"], variable: "--font-sans" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

const title = `${site.firstName} ${site.lastName} | ${site.role}`;

export const metadata: Metadata = {
  metadataBase: new URL("https://harshtandel.is-a.dev"),
  title,
  description: site.intro,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    title,
    description: site.intro,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: title }],
  },
  twitter: { card: "summary_large_image", title, description: site.intro, images: ["/og.jpg"] },
};

export const viewport: Viewport = {
  themeColor: "#f5f4f1",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} ${mono.variable}`}>
      <body>
        {/* Without JavaScript the intro loader would never lift. */}
        <noscript>
          <style>{`[role="status"][aria-label="Loading"]{display:none!important}`}</style>
        </noscript>
        <UIProvider>{children}</UIProvider>
      </body>
    </html>
  );
}
