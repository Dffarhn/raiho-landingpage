"use client";

import { useState } from "react";
import Stage from "../three/Stage";

const ITEMS = [
  {
    id: "notes",
    name: "Catatan dan grup",
    text: "Satu grup adalah satu folder, dan bisa punya subgrup. Tulis dengan tebal, miring, garis bawah, daftar, dan stabilo enam warna. Tempel gambar langsung dari clipboard.",
    action: "Buka folder",
    undo: "Tutup folder",
    turn: -0.45,
    size: 1,
    label: "Folder biru berisi tiga lembar catatan",
  },
  {
    id: "board",
    name: "Papan tugas",
    text: "Setiap grup punya board sendiri, dari Backlog sampai Done. Ada juga board harian untuk tugas yang tidak terikat ke satu grup, lengkap dengan prioritas dan kategori.",
    action: "Pindahkan kartu",
    undo: "Kembalikan kartu",
    turn: -0.4,
    size: 1.2,
    label: "Papan kanban empat kolom dengan kartu berwarna",
  },
  {
    id: "calendar",
    name: "Tenggat",
    text: "Beri tanggal pada catatan atau tugas. Dashboard mengumpulkan yang sudah dekat dan yang terlambat, jadi kamu tahu apa yang dikerjakan lebih dulu.",
    action: "Tandai tanggal",
    undo: "Lepas tanggal",
    turn: -0.4,
    size: 1.2,
    label: "Kalender meja dengan satu tanggal ditandai kuning",
  },
  {
    id: "chat",
    name: "Chat AI",
    text: "Ada di pojok kanan bawah aplikasi. Pakai langganan ChatGPT yang sudah kamu punya lewat Codex, atau API key OpenAI, Gemini, dan Claude. Isi catatan baru ikut terkirim setelah kamu memintanya.",
    action: "Kirim balasan",
    undo: "Tarik balasan",
    turn: -0.3,
    size: 1.15,
    label: "Dua gelembung percakapan, biru dan putih",
  },
];

export default function Desk() {
  const [at, setAt] = useState(0);
  const [open, setOpen] = useState(false);
  const item = ITEMS[at];
  return (
    <section id="fitur" className="wrap py-16 sm:py-24">
      <h2 className="title max-w-[20ch]">Empat hal di meja kerja, satu aplikasi</h2>
      <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
        <div className="order-2 lg:order-1">
          {ITEMS.map((it, i) => (
            <div key={it.id} className="border-b border-line first:border-t">
              <h3>
                <button
                  type="button"
                  aria-expanded={i === at}
                  onClick={() => {
                    setAt(i);
                    setOpen(false);
                  }}
                  className={`min-h-16 w-full py-4 text-left text-2xl transition-colors ${i === at ? "text-text" : "text-muted hover:text-text"}`}
                >
                  {it.name}
                </button>
              </h3>
              {i === at && <p className="max-w-[34rem] pb-6 text-secondary">{it.text}</p>}
            </div>
          ))}
        </div>
        <div className="order-1 flex flex-col overflow-hidden rounded-2xl bg-field-soft lg:order-2">
          <Stage model={item.id} state={open} label={item.label} turn={item.turn} size={item.size} height={1} className="h-[320px] sm:h-[480px]" />
          <div className="flex items-center justify-between gap-4 p-4">
            <p className="text-sm text-secondary">Geser untuk memutar</p>
            <button type="button" onClick={() => setOpen(!open)} className="btn btn-primary !min-h-11">
              {open ? item.undo : item.action}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
