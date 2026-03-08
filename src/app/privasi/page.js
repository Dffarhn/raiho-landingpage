import Link from "next/link";
import Image from "next/image";
import Footer from "../../components/Footer";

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
        <h1 className="text-3xl font-bold tracking-tight">
          Kebijakan Privasi
        </h1>
        <div className="mt-8 space-y-6 text-muted-foreground">
          <p className="leading-8">
            Raiho memproses data dengan memperhatikan privasi pengguna. Ringkasan
            berikut menjelaskan bagaimana data ditangani.
          </p>
          <section>
            <h2 className="text-xl font-semibold text-foreground">
              Data yang kami kumpulkan
            </h2>
            <p className="mt-2 leading-8">
              Untuk penggunaan <strong>lokal</strong>: catatan dan grup disimpan
              di folder yang Anda pilih di perangkat. Raiho tidak mengirim data
              tersebut ke server kami. Untuk penggunaan <strong>online</strong>:
              kami menyimpan data akun (email, informasi profil), grup online,
              serta note dan board yang disinkronkan ke cloud agar dapat diakses
              dari berbagai perangkat dan dibagikan dengan tim.
            </p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-foreground">
              Penggunaan data
            </h2>
            <p className="mt-2 leading-8">
              Data akun dan konten online dipakai untuk menyediakan layanan
              sinkronisasi, berbagi grup, serta penyimpanan konfigurasi (misalnya
              pengaturan AI) di cloud. Kami tidak menjual data pribadi Anda ke
              pihak ketiga.
            </p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-foreground">AI</h2>
            <p className="mt-2 leading-8">
              Fitur AI (Perbaiki, Generate) memakai provider yang Anda pilih
              (misalnya OpenAI, Google Gemini, Anthropic). API key dan teks yang
              dikirim untuk diproses tunduk pada kebijakan privasi provider
              tersebut. Raiho tidak menyimpan riwayat percakapan AI di server kami
              kecuali Anda menyimpan note yang berisi output AI ke grup online.
            </p>
          </section>
          <p className="leading-8">
            Untuk pertanyaan tentang privasi, silakan hubungi kami melalui halaman{" "}
            <Link href="/kontak" className="text-cta hover:underline">
              Kontak
            </Link>
            .
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
