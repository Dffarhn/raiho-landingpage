import Link from "next/link";

const LINKS = [
  ["/", "Beranda"],
  ["/tentang", "Tentang"],
  ["/privasi", "Privasi"],
  ["/kontak", "Kontak"],
];

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="wrap flex flex-col justify-between gap-4 py-8 text-[15px] text-secondary sm:flex-row sm:items-center">
        <p>
          © {new Date().getFullYear()} Raiho, dibuat oleh{" "}
          <a href="https://daffaraihan.vercel.app" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-text">
            Muhammad Daffa Raihan
          </a>
        </p>
        <nav aria-label="Kaki halaman" className="-mx-3 flex flex-wrap">
          {LINKS.map(([href, label]) => (
            <Link key={href} href={href} className="rounded-md px-3 py-2 hover:text-text">
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
