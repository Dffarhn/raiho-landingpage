"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Stage from "../three/Stage";

const NONE = { ctrl: false, alt: false, n: false };

export default function Capture() {
  const [keys, setKeys] = useState(NONE);
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const [saved, setSaved] = useState([]);
  const field = useRef(null);
  const state = useMemo(() => ({ ...keys }), [keys]);

  useEffect(() => {
    const down = (e) => {
      const n = e.code === "KeyN";
      setKeys((old) => ({ ctrl: e.ctrlKey, alt: e.altKey, n: n ? e.ctrlKey && e.altKey : old.n && e.ctrlKey }));
      if (n && e.ctrlKey && e.altKey) {
        e.preventDefault();
        setOpen(true);
      }
    };
    const up = (e) => setKeys((old) => ({ ctrl: e.ctrlKey, alt: e.altKey, n: e.code === "KeyN" ? false : old.n && e.ctrlKey }));
    const clear = () => setKeys(NONE);
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    window.addEventListener("blur", clear);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
      window.removeEventListener("blur", clear);
    };
  }, []);

  useEffect(() => {
    if (open) field.current?.focus({ preventScroll: true });
  }, [open]);

  const press = () => {
    setKeys({ ctrl: true, alt: true, n: true });
    setTimeout(() => {
      setKeys(NONE);
      setOpen(true);
    }, 260);
  };
  const save = () => {
    const value = text.trim();
    if (!value) return;
    setSaved((old) => [value, ...old].slice(0, 3));
    setText("");
    setOpen(false);
  };

  return (
    <section className="wrap grid items-center gap-10 py-16 sm:py-24 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
      <div className="relative">
        <Stage model="keycaps" state={state} label="Tiga tombol keyboard: Ctrl, Alt, dan N" turn={0.3} tilt={0.55} height={0.5} distance={4.4} className="h-[280px] sm:h-[420px]" />
        {open && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              save();
            }}
            className="rise absolute inset-x-0 top-1/2 mx-auto w-[min(100%,400px)] -translate-y-1/2 rounded-2xl border border-line bg-card p-4 shadow-[0_24px_60px_-20px_rgb(17_26_54/0.45)]"
          >
            <label htmlFor="tangkap" className="font-medium">
              Tangkap cepat
            </label>
            <textarea
              id="tangkap"
              ref={field}
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Escape") setOpen(false);
                if (e.key === "Enter" && e.ctrlKey) save();
              }}
              rows={3}
              className="mt-2 block w-full resize-none rounded-lg border border-line bg-page p-3"
            />
            <div className="mt-3 flex justify-end gap-2">
              <button type="button" onClick={() => setOpen(false)} className="min-h-11 rounded-[10px] px-4 hover:bg-raised">
                Tutup
              </button>
              <button type="submit" className="btn btn-primary !min-h-11">
                Simpan
              </button>
            </div>
          </form>
        )}
      </div>
      <div>
        <h2 className="title max-w-[14ch]">Ide lewat, tekan tiga tombol</h2>
        <p className="mt-4 max-w-[32rem] text-lg text-secondary">
          Selama Raiho berjalan, Ctrl+Alt+N membuka kotak kecil di atas aplikasi apa pun. Tulis, simpan, lalu lanjutkan yang tadi. Coba tekan di keyboardmu sekarang.
        </p>
        <button type="button" onClick={press} className="btn btn-primary mt-6">
          Tekan Ctrl+Alt+N
        </button>
        {saved.length > 0 && (
          <div className="mt-8" aria-live="polite">
            <p className="text-sm text-muted">Tersimpan di contoh ini</p>
            <ul className="mt-2 divide-y divide-line border-y border-line">
              {saved.map((note, i) => (
                <li key={`${note}${i}`} className="break-words py-3">
                  {note}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
