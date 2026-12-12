import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Jost, Newsreader } from "next/font/google";
import { Toaster } from "sonner";
import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";
import { RequestDrawer } from "@/components/site/request-drawer";
import { RequestListProvider } from "@/components/site/request-list";
import { IntroProvider } from "@/components/site/intro";
import { SmoothScroll } from "@/components/site/smooth-scroll";
import { FloatingActions } from "@/components/site/floating-actions";
import { SITE_URL } from "@/lib/utils";
import "./globals.css";

const jost = Jost({
  subsets: ["latin"],
  variable: "--font-jost",
  display: "swap",
});

// Technical data (article codes, spec values, references), set the way a spec sheet sets it.
const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});

// Long-form reading in Insights articles.
const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "Meko Denim Mills — Denim fabric, denim garments & knitwear from Karachi",
    template: "%s — Meko Denim Mills",
  },
  description:
    "Meko Denim Mills is a vertically integrated B2B textile manufacturer in Karachi, part of the Mekotex Group. Explore denim fabric, denim garments and knitwear, and request a quote.",
  openGraph: { type: "website", siteName: "Meko Denim Mills", locale: "en_GB" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#022636" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${jost.variable} ${plexMono.variable} ${newsreader.variable}`} suppressHydrationWarning>
      <head>
        {/* Marks that scripting runs, so reveal-on-scroll may hide content first; without it everything shows. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        {/* Without scripting: no intro curtain, and anything motion would have faded in is simply shown. */}
        <noscript>
          <style>{`.intro{display:none!important}[style*="opacity:0"]{opacity:1!important;transform:none!important}[style*="translateY(105%)"]{transform:none!important}`}</style>
        </noscript>
      </head>
      <body className="flex min-h-screen flex-col">
        <a
          href="#main"
          className="sr-only z-300 rounded-full bg-ink px-5 py-3 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <RequestListProvider>
          <IntroProvider>
            <Header />
            <main id="main" className="flex-1">
              {children}
            </main>
            <Footer />
            <RequestDrawer />
            <FloatingActions />
            <SmoothScroll />
            <Toaster
              position="bottom-center"
              toastOptions={{
                style: { borderRadius: 14, fontFamily: "var(--font-jost)" },
              }}
            />
          </IntroProvider>
        </RequestListProvider>
      </body>
    </html>
  );
}
