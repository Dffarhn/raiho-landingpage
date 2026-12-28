"use client";

import { useState } from "react";

// Delapan alat ini sama dengan yang ada di server MCP Raiho.
const ASKS = [
  { ask: "Cari catatan soal vendor cetak", tool: "search_notes", does: "Mencari di isi semua catatan" },
  { ask: "Bacakan notulen rapat mingguan", tool: "read_note", does: "Membaca satu catatan" },
  { ask: "Catat ide ini di grup Kerja", tool: "add_note", does: "Membuat catatan baru" },
  { ask: "Board apa saja yang ada", tool: "list_boards", does: "Menampilkan daftar board" },
  { ask: "Apa saja yang belum selesai", tool: "list_tasks", does: "Menampilkan daftar tugas" },
  { ask: "Tambahkan tugas kirim brosur", tool: "add_task", does: "Menambah kartu ke board" },
  { ask: "Ubah tenggatnya jadi Jumat", tool: "update_task", does: "Mengubah isi satu tugas" },
  { ask: "Pindahkan tugas itu ke Done", tool: "move_task", does: "Memindahkan kartu antar kolom" },
];

export default function Agents() {
  const [at, setAt] = useState(0);
  return (
    <section className="wrap grid gap-10 py-16 sm:py-24 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
      <div>
        <h2 className="title max-w-[14ch]">Asisten AI lain juga bisa membantu</h2>
        <p className="mt-4 max-w-[32rem] text-lg text-secondary">
          Raiho punya server MCP yang berjalan di komputermu. Asisten yang mendukung MCP bisa mencari catatan dan mengurus tugas, tetapi tidak diberi alat untuk menghapus.
        </p>
        <div className="mt-8 rounded-2xl bg-raised p-6" aria-live="polite">
          <p className="text-sm text-secondary">Yang dijalankan Raiho</p>
          <p className="mt-2 break-all font-display text-3xl font-medium">{ASKS[at].tool}</p>
          <p className="mt-2 text-secondary">{ASKS[at].does}</p>
        </div>
      </div>
      <ul className="divide-y divide-line border-y border-line" aria-label="Contoh permintaan">
        {ASKS.map((item, i) => (
          <li key={item.tool}>
            <button
              type="button"
              aria-pressed={i === at}
              onClick={() => setAt(i)}
              className={`min-h-14 w-full px-4 text-left text-lg transition-colors ${i === at ? "bg-raised" : "text-secondary hover:bg-raised/60 hover:text-text"}`}
            >
              {item.ask}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
