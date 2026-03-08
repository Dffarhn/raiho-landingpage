import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ThemeWrapper from "../components/ThemeWrapper";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://raiho.app";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Raiho — Aplikasi Catatan, Board Kanban & AI dalam Satu Tempat",
    template: "%s | Raiho",
  },
  description:
    "Raiho: aplikasi catatan Indonesia yang menggabungkan notes, board Kanban, dan AI. Catat, atur task, perbaiki tulisan dengan AI — gratis untuk mode lokal. Unduh Windows atau pakai di ponsel dan browser.",
  keywords: [
    "aplikasi catatan",
    "aplikasi catatan Indonesia",
    "notes app",
    "kanban board",
    "board kanban",
    "AI writing",
    "perbaiki tulisan dengan AI",
    "aplikasi note dan task",
    "kolaborasi catatan",
    "sinkron note",
    "flying note",
    "todolist dari AI",
    "catatan lokal",
    "catatan di browser",
  ],
  authors: [{ name: "Muhammad Daffa Raihan", url: "https://daffaraihan.vercel.app" }],
  creator: "Muhammad Daffa Raihan",
  publisher: "Raiho",
  formatDetection: { email: false, address: false, telephone: false },
  icons: {
    icon: "/Logo.png",
    apple: "/Logo.png",
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: siteUrl,
    siteName: "Raiho",
    title: "Raiho — Aplikasi Catatan, Board Kanban & AI dalam Satu Tempat",
    description:
      "Catat, atur task di Kanban, dan poles tulisan dengan AI. Satu aplikasi untuk notes, board, dan AI — gratis mode lokal. Unduh Windows atau pakai di ponsel dan browser.",
    images: [
      {
        url: "/Logo.png",
        width: 512,
        height: 512,
        alt: "Logo Raiho - Aplikasi catatan dengan Board dan AI",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Raiho — Aplikasi Catatan, Board Kanban & AI",
    description:
      "Satu aplikasi untuk notes, board Kanban, dan AI. Gratis untuk mode lokal. Unduh atau coba di browser.",
    images: ["/Logo.png"],
  },
  alternates: {
    canonical: siteUrl,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  category: "productivity",
};

export default function RootLayout({ children }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Raiho",
    description:
      "Raiho adalah aplikasi catatan yang menggabungkan notes, board Kanban, dan AI dalam satu tempat. Catat, atur task, dan poles tulisan — gratis untuk mode lokal atau online untuk tim.",
    url: siteUrl,
    applicationCategory: "ProductivityApplication",
    operatingSystem: "Windows, Web",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "IDR",
    },
    author: {
      "@type": "Person",
      name: "Muhammad Daffa Raihan",
      url: "https://daffaraihan.vercel.app",
    },
    inLanguage: "id",
    screenshot: `${siteUrl}/Logo.png`,
  };

  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var t=localStorage.getItem("raiho-theme");if(t==="dark")document.documentElement.classList.add("dark");else document.documentElement.classList.remove("dark");})();`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}
      >
        <ThemeWrapper>{children}</ThemeWrapper>
      </body>
    </html>
  );
}
