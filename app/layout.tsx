import type { Metadata, Viewport } from "next";
import { BIZ_UDPMincho, Liter, Mada } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { SmoothScroll } from "@/components/SmoothScroll";
import { TransitionProvider } from "@/components/ui/TransitionLink";
import { getMedia } from "@/content/media";
import { site } from "@/content/site";
import "./globals.css";

const mincho = BIZ_UDPMincho({ weight: "400", subsets: ["latin"], variable: "--font-mincho" });
const liter = Liter({ weight: "400", subsets: ["latin"], variable: "--font-liter", adjustFontFallback: false });
const mada = Mada({ weight: "400", subsets: ["latin"], variable: "--font-mada" });

// Vercel supplies the live address, including a custom domain once it is connected.
const liveHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const siteUrl = liveHost ? `https://${liveHost}` : site.url;

const ogFile = getMedia("OG-IMAGE").src;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: {
    type: "website",
    siteName: site.name,
    title: site.title,
    description: site.description,
    ...(ogFile ? { images: [ogFile] } : {}),
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#F6F7F2" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${mincho.variable} ${liter.variable} ${mada.variable}`}>
      {/* Browser extensions such as ColorZilla add attributes to <body> before React
          loads. This ignores those attributes only, not errors inside the page. */}
      <body suppressHydrationWarning>
        <noscript>
          <style>{`.reveal-word{transform:none!important}`}</style>
        </noscript>
        <a
          href="#main"
          className="sub fixed left-5 top-3 z-[60] -translate-y-24 rounded-full bg-mustard px-5 py-3 text-charcoal focus:translate-y-0"
        >
          Skip to content
        </a>
        <SmoothScroll>
          <TransitionProvider>
            <Header />
            <main id="main" tabIndex={-1} className="outline-none">
              {children}
            </main>
            <Footer />
          </TransitionProvider>
        </SmoothScroll>
      </body>
    </html>
  );
}
