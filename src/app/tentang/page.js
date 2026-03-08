import Link from "next/link";
import Image from "next/image";
import Footer from "../../components/Footer";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://raiho.app";

export const metadata = {
  title: "Tentang",
  description:
    "Tentang Raiho: aplikasi catatan yang menggabungkan notes, board Kanban, dan AI dalam satu tempat. Untuk individu dan tim kecil, lokal atau online.",
  openGraph: {
    title: "Tentang Raiho — Notes, Board & AI dalam Satu Aplikasi",
    description:
      "Raiho menggabungkan notes, board Kanban, dan AI untuk individu dan tim kecil. Mode lokal tanpa akun atau online untuk berbagi.",
    url: `${siteUrl}/tentang`,
    type: "website",
  },
  alternates: { canonical: `${siteUrl}/tentang` },
};

export default function TentangPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border px-4 py-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-5xl items-center justify-between">
          <Link
            href="/"
            className="focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cta rounded-lg"
          >
            <Image src="/Logo.png" alt="Raiho" width={40} height={40} />
          </Link>
          <Link
            href="/#download"
            className="rounded-lg border border-border px-4 py-2 text-sm font-medium hover:bg-border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cta"
          >
            Unduh
          </Link>
        </div>
      </header>
      <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <h1 className="text-3xl font-bold tracking-tight">Tentang Raiho</h1>
        <p className="mt-6 leading-8 text-muted-foreground">
          Raiho adalah aplikasi catatan yang menggabungkan notes, board
          (Kanban), dan AI dalam satu tempat. Tujuan kami adalah memberi satu
          alat untuk mencatat, mengatur task, dan memoles tulisan — tanpa perlu
          bolak-balik antar aplikasi. Raiho bisa dipakai hanya di perangkat
          (lokal, tanpa wajib akun) atau online untuk berbagi dan sinkron dengan
          tim kecil (maks. 5 orang per grup). Kami fokus pada manfaat konkret:
          satu tempat untuk note, board, dan AI yang terintegrasi dengan format
          Raiho (misalnya blok [board] dan output AI siap untuk Board).
        </p>
        <p className="mt-6 leading-8 text-muted-foreground">
          Raiho ditujukan untuk individu dan tim kecil yang ingin satu tempat
          untuk catatan, task, dan bantuan AI — tanpa harus menggabungkan banyak
          tool terpisah. Jika Anda menghargai opsi menyimpan data hanya di
          perangkat atau butuh sinkron dan berbagi dengan tim kecil, Raiho
          dirancang untuk kedua skenario itu.
        </p>
        <p className="mt-6 leading-8 text-muted-foreground">
          Nilai yang kami pegang: satu aplikasi untuk note, board, dan AI;
          fleksibilitas antara lokal dan online; serta kontrol data — data lokal
          tersimpan di folder yang Anda pilih, tanpa wajib akun untuk mode
          lokal.
        </p>
        <p className="mt-8 leading-8 text-muted-foreground">
          Raiho dikembangkan oleh{" "}
          <a
            href="https://daffaraihan.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="text-cta hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cta rounded"
          >
            Muhammad Daffa Raihan
          </a>
          .
        </p>
      </main>
      <Footer />
    </div>
  );
}
