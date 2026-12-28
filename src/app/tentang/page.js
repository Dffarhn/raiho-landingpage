import Article from "../../components/Article";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://raiho.app";

export const metadata = {
  title: "Tentang",
  description:
    "Tentang Raiho: aplikasi catatan Windows yang menyatukan catatan, board Kanban, vault, dan chat AI, dengan file yang tersimpan di komputermu.",
  openGraph: {
    title: "Tentang Raiho",
    description:
    "Tentang Raiho: aplikasi catatan Windows yang menyatukan catatan, board Kanban, vault, dan chat AI, dengan file yang tersimpan di komputermu.",
    url: `${siteUrl}/tentang`,
    type: "website",
  },
  alternates: { canonical: `${siteUrl}/tentang` },
};

export default function TentangPage() {
  return (
    <Article title="Tentang Raiho">
      <p>
        Raiho dimulai dari kebiasaan yang merepotkan: catatan rapat di satu aplikasi, daftar tugas di aplikasi lain, dan kata sandi entah di mana. Raiho menyatukannya, supaya tugas yang muncul di catatan bisa langsung pindah ke papan.
      </p>
      <h2>Kenapa ditulis ulang</h2>
      <p>
        Versi pertama dibuat dengan Electron, yang membawa browser penuh di dalamnya. Versi sekarang ditulis dengan Rust dan menggambar layarnya sendiri. Di laptop yang sama, memorinya turun dari 123–158 MB menjadi 46 MB.
      </p>
      <h2>Yang dipegang</h2>
      <p>
        Catatan adalah milikmu. Semuanya tersimpan sebagai file di folder yang kamu pilih, bisa dipakai tanpa akun, dan tetap ada kalau suatu hari kamu berhenti memakai Raiho.
      </p>
      <h2>Pembuat</h2>
      <p>
        Raiho dikembangkan oleh{" "}
        <a href="https://daffaraihan.vercel.app" target="_blank" rel="noopener noreferrer">
          Muhammad Daffa Raihan
        </a>
        .
      </p>
    </Article>
  );
}
