"use client";

import { useState } from "react";
import Stage from "../three/Stage";

const MEASURES = {
  ram: { label: "Memori", now: "46 MB", old: "123–158 MB", what: "RAM saat aplikasi terbuka" },
  disk: { label: "Ukuran", now: "15 MB", old: "333 MB", what: "Ruang yang dipakai program di disk" },
};

const REASONS = [
  ["Tidak membawa browser", "Versi lama memuat Chromium penuh hanya untuk menampilkan jendela. Versi Rust menggambar layarnya sendiri."],
  ["Cukup satu file", "Seluruh aplikasi ada di satu file program 15 MB, bukan folder berisi ratusan megabita."],
  ["Kesalahan memori dicegat lebih awal", "Compiler Rust menolak banyak jenis kesalahan memori sebelum programnya jadi, bukan setelah sampai di laptopmu."],
  ["Catatan ditulis utuh", "Isi baru ditulis ke file sementara, lalu ditukar dengan yang lama. File catatan tidak tertinggal setengah jadi saat simpan terputus."],
];

export default function Rust() {
  const [measure, setMeasure] = useState("ram");
  const m = MEASURES[measure];
  return (
    <section id="rust" className="on-field bg-night py-16 sm:py-24">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="title max-w-[17ch]">Ditulis ulang dengan Rust, jadi jauh lebih ringan</h2>
          <div role="group" aria-label="Pilih yang ditimbang" className="flex gap-1 rounded-xl bg-white/10 p-1">
            {Object.entries(MEASURES).map(([id, { label }]) => (
              <button
                key={id}
                type="button"
                aria-pressed={measure === id}
                onClick={() => setMeasure(id)}
                className={`min-h-11 rounded-lg px-5 text-[15px] font-medium transition-colors ${measure === id ? "bg-white text-[#13235c]" : "hover:bg-white/10"}`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        <Stage
          model="scale"
          state={measure}
          label={`Timbangan: Raiho Rust ${m.now} di piring yang naik, versi Electron lama ${m.old} di piring yang turun`}
          className="mx-auto mt-6 h-[300px] max-w-[860px] sm:h-[460px]"
          turn={-0.18}
          height={0.8}
          distance={4.7}
        />
        <dl className="mx-auto grid max-w-[860px] grid-cols-2 gap-6 text-center" aria-live="polite">
          <div>
            <dd className="font-display text-[clamp(1.375rem,0.6rem+3.6vw,3.5rem)] whitespace-nowrap font-medium leading-none tabular-nums">{m.now}</dd>
            <dt className="mt-3 text-white/80">Raiho sekarang, dengan Rust</dt>
          </div>
          <div>
            <dd className="font-display text-[clamp(1.375rem,0.6rem+3.6vw,3.5rem)] whitespace-nowrap font-medium leading-none tabular-nums">{m.old}</dd>
            <dt className="mt-3 text-white/80">Raiho lama, dengan Electron</dt>
          </div>
        </dl>
        <p className="mx-auto mt-6 max-w-[44rem] text-center text-sm text-white/75">
          {m.what}. Diukur di satu laptop Windows 11 pada Desember 2026; hasil di komputermu bisa berbeda.
        </p>
        <dl className="mt-16 grid gap-x-16 gap-y-10 md:grid-cols-2">
          {REASONS.map(([title, text]) => (
            <div key={title}>
              <dt className="font-display text-2xl font-medium">{title}</dt>
              <dd className="mt-2 max-w-[34rem] text-white/80">{text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
