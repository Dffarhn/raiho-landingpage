import { Plus } from "lucide-react";
import Link from "next/link";
import Stage from "../three/Stage";
import { DOWNLOAD_URL, EMAIL, WHATSAPP } from "../../lib";

const NEXT = [
  ["Data lebih aman", "Riwayat versi, cadangan otomatis, ekspor ke Markdown"],
  ["Menulis lebih cepat", "Pindah catatan dengan Ctrl+K, checklist, judul, dan tautan"],
  ["Catatan saling terhubung", "Tautan antar catatan, tag, catatan harian, template"],
  ["Pengingat", "Notifikasi Windows, lampiran file, simpan halaman web"],
  ["Ponsel", "Buka dan ubah catatan dari HP"],
];

export function Next() {
  return (
    <section className="border-t border-line bg-card py-16 sm:py-24">
      <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
        <div>
          <h2 className="title max-w-[14ch]">Yang belum ada, dan urutannya</h2>
          <p className="mt-4 max-w-[32rem] text-lg text-secondary">
            Supaya kamu tidak menebak sebelum mencoba, ini rencana berikutnya dari yang paling dulu dikerjakan.
          </p>
        </div>
        <ol className="divide-y divide-line border-y border-line">
          {NEXT.map(([title, text], i) => (
            <li key={title} className="grid grid-cols-[2rem_1fr] gap-x-4 py-5">
              <span className="font-display text-xl tabular-nums text-muted">{i + 1}</span>
              <div>
                <h3 className="text-xl">{title}</h3>
                <p className="mt-1 text-secondary">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export const FAQ = [
  ["Apakah Raiho gratis?", "Ya, untuk pemakaian di komputermu sendiri. Chat AI memakai langganan ChatGPT atau API key milikmu, jadi biayanya mengikuti layanan itu."],
  ["Bisa dipakai tanpa internet?", "Bisa. Catatan, board, dan vault berjalan di komputer. Internet hanya dipakai untuk chat AI dan grup online."],
  ["Apakah isi catatan dikirim ke AI?", "Tidak dengan sendirinya. Isi catatan ikut terkirim kalau kamu mencentang pilihan menyertakan catatan atau memakai tombol saran seperti Ringkas."],
  ["Bisa dipakai di HP atau Mac?", "Belum. Saat ini Raiho berjalan di Windows. Versi ponsel ada di rencana, setelah fitur keamanan data dan pengingat."],
  ["Bagaimana kalau berhenti memakai Raiho?", "Catatanmu tetap ada di folder sebagai file .md berisi HTML, jadi bisa dibuka dengan browser atau editor teks."],
];

export function Questions() {
  return (
    <section id="tanya" className="wrap grid gap-10 py-16 sm:py-24 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
      <h2 className="title max-w-[12ch]">Yang sering ditanyakan</h2>
      <div className="divide-y divide-line border-y border-line">
        {FAQ.map(([q, a]) => (
          <details key={q} className="group">
            <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-3 font-display text-xl font-medium [&::-webkit-details-marker]:hidden">
              {q}
              <Plus size={18} strokeWidth={1.5} aria-hidden className="shrink-0 text-muted transition-transform duration-200 group-open:rotate-45" />
            </summary>
            <p className="max-w-[40rem] pb-6 text-secondary">{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function Get() {
  return (
    <section id="unduh" className="on-field relative overflow-hidden bg-field">
      <svg aria-hidden viewBox="0 0 1440 200" preserveAspectRatio="none" className="absolute inset-x-0 top-[-1px] h-24 w-full text-page sm:h-40">
        <path fill="currentColor" d="M0 0H1440V20C1270 130 1110 150 920 92C740 38 610 -6 430 32C250 70 140 120 0 170Z" />
      </svg>
      <Stage
        model="tile"
        label="Logo Raiho tiga dimensi"
        className="!absolute bottom-0 right-[max(0px,calc(50vw-660px))] hidden h-[460px] w-[480px] lg:block"
        turn={0.5}
        tilt={0.1}
        size={0.95}
        height={0.2}
        distance={5.2}
        wall
      />
      <div className="wrap relative pb-20 pt-40 sm:pb-28 sm:pt-56">
        <h2 className="title max-w-[16ch] !text-[clamp(2.25rem,1.3rem+3.6vw,4rem)]">
          {DOWNLOAD_URL ? "Pasang, pilih folder, mulai menulis" : "Installer belum dirilis untuk umum"}
        </h2>
        <p className="mt-5 max-w-[36rem] text-lg text-white/90">
          {DOWNLOAD_URL
            ? "Untuk Windows. Tidak perlu akun atau kartu kredit."
            : "Mau mencoba lebih dulu? Kirim pesan lewat WhatsApp atau email, dan sebutkan versi Windows yang kamu pakai."}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          {DOWNLOAD_URL && (
            <a href={DOWNLOAD_URL} className="btn btn-paper">
              Unduh untuk Windows
            </a>
          )}
          <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className={`btn ${DOWNLOAD_URL ? "btn-line" : "btn-paper"}`}>
            Tulis lewat WhatsApp
          </a>
          {!DOWNLOAD_URL && (
            <a href={`mailto:${EMAIL}?subject=Mencoba%20Raiho`} className="btn btn-line">
              Kirim email
            </a>
          )}
        </div>
        <p className="mt-8 text-white/85">
          Ada pertanyaan lain?{" "}
          <Link href="/kontak" className="underline underline-offset-4">
            Buka halaman kontak
          </Link>
        </p>
      </div>
    </section>
  );
}
