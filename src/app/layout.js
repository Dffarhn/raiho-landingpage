import { Familjen_Grotesk, Figtree } from "next/font/google";
import "./globals.css";
import ThemeWrapper from "../components/ThemeWrapper";

const familjen = Familjen_Grotesk({ variable: "--font-familjen", subsets: ["latin"] });
const figtree = Figtree({ variable: "--font-figtree", subsets: ["latin"] });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://raiho.app";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Raiho: aplikasi catatan dengan board Kanban dan AI untuk Windows",
    template: "%s | Raiho",
  },
  description:
      "Aplikasi catatan Windows yang ringan: catatan, board Kanban, vault terenkripsi, dan chat AI dalam satu tempat. Ditulis dengan Rust, file tersimpan di foldermu sendiri.",
  keywords: [
    "aplikasi catatan",
    "aplikasi catatan Indonesia",
    "notes app",
    "kanban board",
    "board kanban",
    "AI writing",
    "aplikasi note dan task",
    "flying note",
    "todolist dari AI",
    "catatan lokal",
    "aplikasi catatan Rust",
    "aplikasi catatan ringan",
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
    title: "Raiho: catatan yang langsung jadi daftar kerja",
    description:
      "Aplikasi catatan Windows yang ringan: catatan, board Kanban, vault terenkripsi, dan chat AI dalam satu tempat. Ditulis dengan Rust, file tersimpan di foldermu sendiri.",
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
    title: "Raiho: catatan yang langsung jadi daftar kerja",
    description:
      "Aplikasi catatan Windows yang ringan: catatan, board Kanban, vault terenkripsi, dan chat AI dalam satu tempat. Ditulis dengan Rust, file tersimpan di foldermu sendiri.",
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
    "@type": "SoftwareApplication",
    name: "Raiho",
    description:
      "Aplikasi catatan Windows yang ringan: catatan, board Kanban, vault terenkripsi, dan chat AI dalam satu tempat. Ditulis dengan Rust, file tersimpan di foldermu sendiri.",
    url: siteUrl,
    applicationCategory: "ProductivityApplication",
    operatingSystem: "Windows",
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
    <html lang="id" className={`${familjen.variable} ${figtree.variable}`} suppressHydrationWarning>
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
        className="antialiased"
      >
        <ThemeWrapper>{children}</ThemeWrapper>
      </body>
    </html>
  );
}
