import Link from "next/link";
import { Space_Grotesk, Manrope } from "next/font/google";
import { getSiteUrl } from "@/lib/siteConfig";
import "./globals.css";

const headingFont = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["500", "700"]
});

const bodyFont = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700"]
});

const siteUrl = getSiteUrl();

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "AI Tools Hub | Free AI Generators",
    template: "%s | AI Tools Hub"
  },
  description:
    "Generate business names, bios, titles, startup ideas, and slogans with practical AI workflows.",
  keywords: [
    "AI tools",
    "business name generator",
    "instagram bio generator",
    "youtube title generator",
    "startup name generator",
    "slogan generator"
  ],
  category: "technology",
  openGraph: {
    title: "AI Tools Hub",
    description:
      "A practical suite of AI generators for creators, founders, and growth teams.",
    url: siteUrl,
    siteName: "AI Tools Hub",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Tools Hub",
    description:
      "A practical suite of AI generators for creators, founders, and growth teams."
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${headingFont.variable} ${bodyFont.variable}`}>
      <body className="font-[var(--font-body)]">
        <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/80 backdrop-blur-md">
          <div className="container-app flex h-16 items-center justify-between">
            <Link href="/" className="font-[var(--font-heading)] text-lg font-semibold text-slate-900">
              AI Tools Hub
            </Link>
            <div className="hidden items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs text-slate-600 sm:inline-flex">
              <span className="h-2 w-2 rounded-full bg-emerald-500 pulse-soft" />
              Production-ready generators
            </div>
          </div>
        </header>

        <main>{children}</main>

        <footer className="border-t border-slate-200/80 bg-white/60">
          <div className="container-app py-8 text-sm text-slate-600">
            <p>AI Tools Hub. Built with Next.js, Tailwind, and a resilient live/demo AI pipeline.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}