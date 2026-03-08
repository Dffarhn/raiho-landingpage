"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Footer() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <footer className="border-t border-border px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-6 sm:flex-row">
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Raiho · Dibuat oleh{" "}
          <a
            href="https://daffaraihan.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cta rounded"
          >
            Muhammad Daffa Raihan
          </a>
        </p>
        <nav className="flex flex-wrap justify-center gap-6" aria-label="Footer">
          <Link
            href="/tentang"
            className="text-sm text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cta"
          >
            Tentang
          </Link>
          <Link
            href="/privasi"
            className="text-sm text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cta"
          >
            Privasi
          </Link>
          <Link
            href={isHome ? "/#kontak" : "/kontak"}
            className="text-sm text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cta"
          >
            Kontak
          </Link>
          <Link
            href="/"
            className="text-sm text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cta"
          >
            Beranda
          </Link>
        </nav>
      </div>
    </footer>
  );
}
