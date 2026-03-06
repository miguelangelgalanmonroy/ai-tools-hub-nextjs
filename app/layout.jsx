import Link from "next/link";
import "./globals.css";

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://your-domain.vercel.app"),
  title: {
    default: "AI Tools Hub | Free AI Generators",
    template: "%s | AI Tools Hub"
  },
  description:
    "Generate business names, bios, titles, startup ideas, and slogans with simple AI tools.",
  keywords: [
    "AI tools",
    "business name generator",
    "instagram bio generator",
    "youtube title generator",
    "startup name generator",
    "slogan generator"
  ],
  openGraph: {
    title: "AI Tools Hub",
    description:
      "A collection of practical AI generators for creators, founders, and marketers.",
    url: process.env.NEXT_PUBLIC_SITE_URL || "https://your-domain.vercel.app",
    siteName: "AI Tools Hub",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Tools Hub",
    description:
      "A collection of practical AI generators for creators, founders, and marketers."
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header className="border-b border-slate-200 bg-white">
          <div className="container-app flex h-16 items-center justify-between">
            <Link href="/" className="text-lg font-semibold text-brand-700">
              AI Tools Hub
            </Link>
            <p className="text-sm text-slate-600">Fast generators for everyday ideas</p>
          </div>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}