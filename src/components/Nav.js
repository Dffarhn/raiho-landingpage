import { DOWNLOAD_URL } from "../lib";
import Link from "next/link";
import Image from "next/image";
import ThemeToggle from "./ThemeToggle";

const LINKS = [
  ["/#coba", "Coba"],
  ["/#fitur", "Fitur"],
  ["/#rust", "Kenapa ringan"],
  ["/#data", "Data"],
  ["/#tanya", "Tanya jawab"],
];

export default function Nav({ onField = false }) {
  return (
    <header className={onField ? "relative z-10" : "border-b border-line"}>
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2 rounded-md font-display text-lg font-medium">
          <Image src="/Logo.png" alt="" width={32} height={34} priority />
          Raiho
        </Link>
        <nav aria-label="Utama" className="hidden gap-1 md:flex">
          {LINKS.map(([href, label]) => (
            <Link key={href} href={href} className="rounded-md px-3 py-2 text-[15px] transition-colors hover:bg-current/10">
              {label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-1">
          <ThemeToggle />
          <Link href="/#unduh" className={`btn !min-h-11 !px-4 text-[15px] ${onField ? "btn-paper" : "btn-primary"}`}>
            {DOWNLOAD_URL ? "Unduh" : "Minta akses"}
          </Link>
        </div>
      </div>
    </header>
  );
}
