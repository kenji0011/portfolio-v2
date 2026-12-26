import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Newsreader } from "next/font/google";
import { AppShell } from "@/components/layout/AppShell";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const newsreader = Newsreader({
  variable: "--font-serif",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_URL = "https://kenji-dev.vercel.app";

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0b0b0a" },
    { media: "(prefers-color-scheme: light)", color: "#dcd4c8" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Kean Salvahan — Data Systems & Software Craft",
    template: "%s — Kean Salvahan",
  },
  description:
    "Portfolio of Kean Gabriel Salvahan — Computer Science student building data-driven software, auditing data integrity, and automating quality workflows.",
  keywords: [
    "Kean Salvahan",
    "Kean Gabriel Salvahan",
    "Data Analytics",
    "Quality Assurance",
    "Test Automation",
    "Computer Science",
    "Intelligent Systems",
    "Next.js",
    "Python",
    "PostgreSQL",
  ],
  authors: [{ name: "Kean Gabriel Salvahan", url: SITE_URL }],
  creator: "Kean Gabriel Salvahan",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Kean Salvahan",
    title: "Kean Salvahan — Data Systems & Software Craft",
    description:
      "Computer Science student building data-driven software, auditing data integrity, and automating quality workflows.",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kean Salvahan — Data Systems & Software Craft",
    description:
      "Computer Science student building data-driven software, auditing data integrity, and automating quality workflows.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('portfolio-theme');
    var theme = saved === 'light' ? 'light' : 'dark';
    var root = document.documentElement;
    root.dataset.theme = theme;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className="dark"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body
        className={`${geistSans.variable} ${newsreader.variable} ${geistMono.variable} antialiased`}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[300] focus:px-4 focus:py-2.5 focus:rounded-full focus:text-sm focus:font-medium focus:bg-[var(--accent)] focus:text-[var(--accent-fg)] focus:outline-none"
        >
          Skip to main content
        </a>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
