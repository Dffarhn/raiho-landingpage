"use client";

import { useState } from "react";
import { File, Folder, Image as ImageIcon, Lock } from "lucide-react";
import Stage from "../three/Stage";

const TREE = [
  [0, Folder, "Catatan", "Folder yang kamu pilih sendiri"],
  [1, Folder, "Kerja", "Satu grup"],
  [2, File, "Rapat-mingguan.md", "Satu catatan, satu file"],
  [2, Folder, "images", "Gambar yang kamu tempel"],
  [3, ImageIcon, "paste-1766720000.png", ""],
  [2, Folder, ".raiho", "Tenggat dan vault grup ini"],
  [3, Lock, "vault.enc", "Terenkripsi"],
  [1, Folder, "Rumah", ""],
];

export default function Data() {
  const [open, setOpen] = useState(false);
  return (
    <section id="data" className="border-y border-line bg-card py-16 sm:py-24">
      <div className="wrap">
        <h2 className="title max-w-[20ch]">Catatanmu tetap file di komputermu</h2>
        <p className="mt-4 max-w-[38rem] text-lg text-secondary">
          Tidak perlu akun untuk mulai. Pindahkan foldernya, salin ke hard disk lain, atau buka lewat File Explorer kapan saja.
        </p>
        <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <ul className="rounded-2xl border border-line bg-page p-3 text-[15px]" aria-label="Contoh isi folder Raiho">
              {TREE.map(([depth, Icon, name, note]) => (
                <li key={name} className="flex min-h-11 items-center gap-2 px-2" style={{ paddingLeft: 8 + depth * 20 }}>
                  <Icon size={16} strokeWidth={1.5} className="shrink-0 text-muted" aria-hidden />
                  <span className="min-w-0 truncate">{name}</span>
                  {note && <span className="ml-auto hidden pl-4 text-right text-sm text-muted sm:block">{note}</span>}
                </li>
              ))}
            </ul>
            <p className="mt-6 max-w-[34rem] text-secondary">
              Catatan atau grup yang dihapus masuk ke Recycle Bin, jadi masih bisa diambil lagi.
            </p>
          </div>
          <div>
            <div className="overflow-hidden rounded-2xl bg-field-soft">
              <Stage model="safe" state={open} label="Brankas kecil biru, pintunya bisa dibuka" turn={-0.5} size={0.92} height={0.9} distance={5.4} className="h-[300px] sm:h-[320px]" />
              <div className="flex justify-end p-4 pt-0">
                <button type="button" onClick={() => setOpen(!open)} className="btn btn-primary !min-h-11">
                  {open ? "Kunci vault" : "Buka vault"}
                </button>
              </div>
            </div>
            <h3 className="mt-6 text-2xl">Vault untuk yang rahasia</h3>
            <p className="mt-2 max-w-[34rem] text-secondary">
              Simpan kata sandi dan kunci di vault tiap grup. Isinya dienkripsi dengan AES-256-GCM dan hanya terbuka dengan kata sandi utamamu. Simpan baik-baik, karena kata sandi itu tidak bisa dipulihkan.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
