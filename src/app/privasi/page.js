import Link from "next/link";
import Article from "../../components/Article";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://raiho.app";

export const metadata = {
  title: "Kebijakan Privasi",
  description:
    "Kebijakan privasi Raiho: cara kami mengolah dan melindungi data akun, note, dan grup. Mode lokal dan online.",
  openGraph: {
    title: "Kebijakan Privasi Raiho",
    description: "Bagaimana Raiho memproses dan melindungi data pengguna: lokal dan online.",
    url: `${siteUrl}/privasi`,
    type: "website",
  },
  alternates: { canonical: `${siteUrl}/privasi` },
  robots: { index: true, follow: true },
};

export default function PrivasiPage() {
  return (
    <Article title="Kebijakan privasi">
      <p>Halaman ini menjelaskan data apa yang disimpan Raiho, di mana, dan kapan data itu keluar dari komputermu.</p>
      <h2>Pemakaian di komputer sendiri</h2>
      <p>Catatan, board, dan vault disimpan di folder yang kamu pilih. Raiho tidak mengirimnya ke server kami.</p>
      <h2>Grup online</h2>
      <p>
        Kalau kamu membuat akun dan memakai grup online, kami menyimpan data akun (email dan informasi profil), isi grup online, serta catatan dan board di dalamnya supaya bisa dibuka dari perangkat lain dan dibagikan. Pengaturan AI juga ikut disimpan di cloud saat kamu masuk. Kami tidak menjual data pribadimu ke pihak ketiga.
      </p>
      <h2>Chat AI</h2>
      <p>
        Pesan chat dikirim ke layanan yang kamu pilih: ChatGPT lewat Codex, atau OpenAI, Google Gemini, dan Anthropic lewat API key. Isi catatan yang terbuka hanya ikut terkirim kalau kamu mencentang pilihannya atau memakai tombol saran. Teks yang terkirim mengikuti kebijakan privasi layanan tersebut. Raiho tidak menyimpan percakapan AI di server kami, kecuali kamu memasukkan jawabannya ke catatan di grup online.
      </p>
      <h2>Pertanyaan</h2>
      <p>
        Tulis lewat <Link href="/kontak">halaman kontak</Link>.
      </p>
    </Article>
  );
}
