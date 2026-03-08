import Link from "next/link";
import Image from "next/image";
import Footer from "../../components/Footer";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://raiho.app";

export const metadata = {
  title: "Kontak",
  description:
    "Hubungi Raiho: email dan WhatsApp untuk dukungan, pertanyaan produk, atau umpan balik. Respon cepat.",
  openGraph: {
    title: "Kontak Raiho — Dukungan & Pertanyaan",
    description: "Hubungi tim Raiho lewat email atau WhatsApp untuk bantuan dan pertanyaan.",
    url: `${siteUrl}/kontak`,
    type: "website",
  },
  alternates: { canonical: `${siteUrl}/kontak` },
};

export default function KontakPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border px-4 py-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-5xl items-center justify-between">
          <Link
            href="/"
            className="focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cta rounded-lg"
          >
            <Image
              src="/Logo.png"
              alt="Raiho"
              width={40}
              height={40}
            />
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
        <h1 className="text-3xl font-bold tracking-tight">Kontak</h1>
        <p className="mt-6 leading-8 text-muted-foreground">
          Punya pertanyaan, saran, atau butuh bantuan? Silakan hubungi kami.
        </p>
        <div className="mt-10 space-y-8">
          <div className="rounded-xl border border-border bg-background p-6">
            <p className="text-sm font-medium text-foreground">Email</p>
            <a
              href="mailto:daffaraihan2004.work@gmail.com"
              className="mt-2 block text-cta hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cta"
            >
              daffaraihan2004.work@gmail.com
            </a>
          </div>
          <div className="rounded-xl border border-border bg-background p-6">
            <p className="text-sm font-medium text-foreground">WhatsApp</p>
            <a
              href="https://wa.me/6282253503356"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 block text-cta hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cta"
            >
              082253503356
            </a>
            <p className="mt-2 text-sm text-muted-foreground">
              Klik untuk chat langsung lewat WhatsApp.
            </p>
          </div>
          <p className="text-sm text-muted-foreground">
            Kami berusaha membalas dalam 1–2 hari kerja. Untuk bantuan teknis,
            sertakan versi aplikasi dan sistem operasi Anda.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
