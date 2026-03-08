"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Mail, MessageCircle } from "lucide-react";
import Footer from "./Footer";
import MockupGallery from "./MockupGallery";

const fadeInUp = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.4 },
};

const stagger = {
  animate: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

export default function HomeContent() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero */}
      <motion.section
        className="px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
        initial="initial"
        animate="animate"
        variants={stagger}
      >
        <div className="mx-auto max-w-3xl text-center">
          <motion.div variants={fadeInUp}>
            <Link
              href="/"
              className="inline-block rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cta"
            >
              <Image
                src="/Logo.png"
                alt="Raiho - aplikasi catatan dengan Board dan AI"
                width={80}
                height={80}
                className="mx-auto"
                priority
              />
            </Link>
          </motion.div>
          <motion.h1
            className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl"
            variants={fadeInUp}
          >
            Catatan, Board, dan AI dalam Satu Aplikasi
          </motion.h1>
          <motion.p
            className="mt-6 text-lg leading-8 text-muted-foreground"
            variants={fadeInUp}
          >
            Raiho membantu kamu mencatat, mengatur task di Kanban, dan memoles
            tulisan dengan AI — lokal di perangkat atau online untuk tim.
          </motion.p>
          <motion.div
            className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center"
            variants={fadeInUp}
          >
            <a
              href="#download"
              className="inline-flex items-center justify-center rounded-xl bg-cta px-6 py-3.5 text-base font-semibold text-cta-foreground shadow-md hover:shadow-lg hover:opacity-95 transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cta"
            >
              Unduh Raiho untuk Windows
            </a>
            <a
              href="#download"
              className="inline-flex items-center justify-center rounded-xl border-2 border-border bg-card px-6 py-3.5 text-base font-semibold hover:bg-border hover:border-foreground/20 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cta"
            >
              Raiho di Ponsel & Browser
            </a>
          </motion.div>
          <motion.p
            className="mt-4 text-sm text-muted-foreground"
            variants={fadeInUp}
          >
            Gratis untuk penggunaan lokal — tanpa kartu kredit.
          </motion.p>
          <motion.div
            className="mx-auto mt-12 max-w-5xl"
            variants={fadeInUp}
          >
            <MockupGallery />
          </motion.div>
        </div>
      </motion.section>

      {/* Problem / Benefit */}
      <motion.section
        className="border-t border-border bg-card/50 px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.4 }}
      >
        <div className="mx-auto max-w-3xl">
          <p className="text-center text-lg leading-8 text-muted-foreground">
            Catatan di banyak tempat, task terpisah dari note, dan mau AI yang
            langsung terhubung ke workflow? Raiho menggabungkan semuanya: satu
            aplikasi untuk notes, board, dan AI yang siap dipakai untuk perbaikan
            teks dan daftar task.
          </p>
        </div>
      </motion.section>

      {/* Features */}
      <motion.section
        className="border-t border-border px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, margin: "-60px" }}
        variants={stagger}
      >
        <div className="mx-auto max-w-5xl">
          <motion.h2
            className="text-center text-3xl font-bold tracking-tight text-foreground"
            variants={fadeInUp}
          >
            Fitur
          </motion.h2>
          <motion.div
            className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
            variants={stagger}
          >
            {[
              {
                title: "Notes & Grup",
                desc: "Organisir catatan dalam grup. Satu note satu file; rich text, gambar, dan template nama file per grup.",
              },
              {
                title: "Board (Kanban)",
                desc: "Backlog, In Progress, Review, Done. Tandai bagian note dengan [board] lalu satu klik kirim ke Board.",
              },
              {
                title: "AI",
                desc: "Perbaiki ejaan dan gaya, atau generate ringkasan dan todolist. Output siap untuk editor dan Board Raiho.",
              },
              {
                title: "Online & Berbagi",
                desc: "Grup online bisa dibagikan ke tim (maks. 5 orang); sinkron antar perangkat dengan akun yang sama.",
              },
              {
                title: "Flying note (desktop)",
                desc: "Buka note di jendela mengambang untuk rapat atau Zoom; ketik dan simpan tanpa menutup meeting.",
                wide: true,
              },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                className={`rounded-2xl border border-card-border bg-card p-6 shadow-md hover:shadow-lg transition-shadow ${
                  item.wide ? "sm:col-span-2 lg:col-span-1" : ""
                }`}
                variants={fadeInUp}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
              >
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <p className="mt-2 text-muted-foreground">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* Testimonial */}
      <motion.section
        className="border-t border-border px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, margin: "-60px" }}
        variants={stagger}
      >
        <div className="mx-auto max-w-5xl">
          <motion.h2
            className="text-center text-3xl font-bold tracking-tight"
            variants={fadeInUp}
          >
            Apa kata mereka
          </motion.h2>
          <motion.div
            className="mt-12 grid gap-8 sm:grid-cols-2"
            variants={stagger}
          >
            {[
              {
                quote:
                  "Akhirnya satu aplikasi untuk catatan, board, dan AI. Tidak perlu bolak-balik antar tool lagi — semuanya terhubung.",
                name: "Pengguna beta",
                role: "Individu",
              },
              {
                quote:
                  "Saya suka opsi lokal tanpa wajib akun. Data tetap di perangkat saya, tapi kalau butuh sinkron dengan tim bisa pakai grup online.",
                name: "Pengguna beta",
                role: "Tim kecil",
              },
            ].map((item) => (
              <motion.div
                key={item.quote.slice(0, 24)}
                className="rounded-2xl border border-card-border bg-card p-6 shadow-md hover:shadow-lg transition-shadow"
                variants={fadeInUp}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
              >
                <p className="text-muted-foreground">&ldquo;{item.quote}&rdquo;</p>
                <p className="mt-4 font-medium text-foreground">{item.name}</p>
                {item.role && (
                  <p className="text-sm text-muted-foreground">{item.role}</p>
                )}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* How it works */}
      <motion.section
        className="border-t border-border bg-card/50 px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, margin: "-60px" }}
        variants={stagger}
      >
        <div className="mx-auto max-w-3xl">
          <motion.h2
            className="text-center text-3xl font-bold tracking-tight"
            variants={fadeInUp}
          >
            Cara pakai
          </motion.h2>
          <ol className="mt-12 space-y-8">
            {[
              {
                step: "1",
                title: "Download atau buka",
                desc: "Unduh Raiho untuk Windows atau buka Raiho di ponsel & browser.",
              },
              {
                step: "2",
                title: "Buat grup & note",
                desc: "Buat grup (lokal di perangkat atau online untuk berbagi), lalu tambah catatan.",
              },
              {
                step: "3",
                title: "Pakai Board & AI",
                desc: "Tandai teks dengan [board], kirim ke Board, dan pakai AI untuk perbaiki atau generate teks.",
              },
            ].map((item) => (
              <motion.li
                key={item.step}
                className="flex gap-4"
                variants={fadeInUp}
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cta text-lg font-bold text-cta-foreground">
                  {item.step}
                </span>
                <div>
                  <h3 className="font-semibold">{item.title}</h3>
                  <p className="mt-1 text-muted-foreground">{item.desc}</p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </motion.section>

      {/* FAQ */}
      <motion.section
        className="border-t border-border bg-card/30 px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.4 }}
      >
        <div className="mx-auto max-w-3xl">
          <h2 className="text-center text-3xl font-bold tracking-tight">
            Pertanyaan yang sering diajukan
          </h2>
          <dl className="mt-12 space-y-8">
            {[
              {
                q: "Apakah Raiho gratis?",
                a: "Ya. Penggunaan lokal sepenuhnya gratis. Opsi online untuk sinkron dan berbagi dengan tim juga tersedia.",
              },
              {
                q: "Data saya disimpan di mana?",
                a: "Mode lokal: data disimpan di folder yang Anda pilih di perangkat Anda. Mode online: data disinkronkan ke cloud agar bisa diakses dari berbagai perangkat dan dibagikan dengan tim.",
              },
              {
                q: "Apa beda grup lokal dan online?",
                a: "Grup lokal hanya tersedia di perangkat Anda dan tidak memerlukan akun. Grup online disimpan di cloud, bisa dibagikan ke tim (maks. 5 orang per grup), dan sinkron antar perangkat dengan akun yang sama.",
              },
              {
                q: "Platform apa saja yang didukung?",
                a: "Saat ini: Windows (desktop) dan versi web yang bisa dipakai di ponsel atau browser.",
              },
            ].map((item) => (
              <div key={item.q}>
                <dt className="font-semibold text-foreground">{item.q}</dt>
                <dd className="mt-2 leading-7 text-muted-foreground">{item.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </motion.section>

      {/* Download / CTA */}
      <motion.section
        id="download"
        className="border-t border-border bg-card/50 px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.4 }}
      >
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight">Download</h2>
          <p className="mt-4 text-muted-foreground">
            Mulai pakai Raiho — lokal di perangkat atau online untuk tim.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center">
            <a
              href="#"
              className="inline-flex items-center justify-center rounded-xl bg-cta px-6 py-3.5 text-base font-semibold text-cta-foreground shadow-md hover:shadow-lg hover:opacity-95 transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cta"
            >
              Unduh untuk Windows
            </a>
            <a
              href="#"
              className="inline-flex items-center justify-center rounded-xl border-2 border-border bg-card px-6 py-3.5 text-base font-semibold hover:bg-border hover:border-foreground/20 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cta"
            >
              Raiho di Ponsel & Browser
            </a>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            Data lokal tetap di perangkat Anda. Tanpa wajib akun untuk mode lokal.
          </p>
          <p className="mt-6">
            <Link
              href="/docs"
              className="text-cta hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cta"
            >
              Dokumentasi & bantuan
            </Link>
          </p>
        </div>
      </motion.section>

      {/* Kontak — tampil di depan */}
      <motion.section
        id="kontak"
        className="border-t border-border bg-card/30 px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.4 }}
      >
        <div className="mx-auto max-w-3xl">
          <h2 className="text-center text-3xl font-bold tracking-tight">
            Kontak
          </h2>
          <p className="mt-4 text-center text-muted-foreground">
            Punya pertanyaan, saran, atau butuh bantuan? Hubungi kami.
          </p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            <motion.a
              href="mailto:daffaraihan2004.work@gmail.com"
              className="flex items-center gap-4 rounded-2xl border border-card-border bg-card p-6 shadow-md transition-shadow hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cta"
              whileHover={{ y: -2 }}
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-cta/10 text-cta">
                <Mail className="h-6 w-6" aria-hidden />
              </div>
              <div className="min-w-0">
                <p className="font-semibold text-foreground">Email</p>
                <p className="mt-1 truncate text-sm text-muted-foreground sm:break-all">
                  daffaraihan2004.work@gmail.com
                </p>
              </div>
            </motion.a>
            <motion.a
              href="https://wa.me/6282253503356"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 rounded-2xl border border-card-border bg-card p-6 shadow-md transition-shadow hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cta"
              whileHover={{ y: -2 }}
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-cta/10 text-cta">
                <MessageCircle className="h-6 w-6" aria-hidden />
              </div>
              <div className="min-w-0">
                <p className="font-semibold text-foreground">WhatsApp</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  082253503356
                </p>
              </div>
            </motion.a>
          </div>
          <p className="mt-6 text-center text-sm text-muted-foreground">
            Kami berusaha membalas dalam 1–2 hari kerja.{" "}
            <Link
              href="/kontak"
              className="text-cta hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cta"
            >
              Halaman kontak lengkap
            </Link>
          </p>
        </div>
      </motion.section>

      <Footer />
    </div>
  );
}
