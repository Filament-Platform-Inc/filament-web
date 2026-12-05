import type { Metadata, Viewport } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import { ViewTransition } from "react";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import "./globals.css";

// Spec §4.1: Fraunces (soft serif, SOFT axis set to 100 in CSS) + Plus Jakarta Sans.
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin", "latin-ext"],
  axes: ["opsz", "SOFT"],
  style: ["normal", "italic"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://filamentplatform.com"),
  title: {
    default: "Filament: custom software for GTA small businesses",
    template: "%s · Filament",
  },
  description:
    "We build the booking, ordering and quoting tools your business actually needs. Fast, affordable, and local to the Greater Toronto Area.",
  alternates: { canonical: "/" },
  openGraph: {
    siteName: "Filament",
    type: "website",
    locale: "en_CA",
  },
};

export const viewport: Viewport = {
  colorScheme: "dark light",
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0A1730" },
    { media: "(prefers-color-scheme: light)", color: "#FBF8F1" },
  ],
};

// Spec §10: runs before first paint. Saved choice wins, then the system
// setting; with no preference at all the brand default is dark.
const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t!=="dark"&&t!=="light"){t=window.matchMedia("(prefers-color-scheme: light)").matches?"light":"dark"}document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme="dark"}})();`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      dir="ltr"
      data-theme="dark"
      className={`${fraunces.variable} ${jakarta.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-dvh flex-col">
        <a href="#content" className="skip-link">
          Skip to content
        </a>
        <Nav />
        <ViewTransition name="page">
          <main id="content" tabIndex={-1} className="flex-1 outline-none">
            {children}
          </main>
        </ViewTransition>
        <Footer />
      </body>
    </html>
  );
}
