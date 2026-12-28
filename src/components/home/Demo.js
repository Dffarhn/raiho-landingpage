"use client";

import { useState } from "react";
import { motion, MotionConfig } from "framer-motion";
import { ArrowRight, FileText, Folder, Send } from "lucide-react";

const START = "Kirim undangan rapat\nRapikan notulen\nCek anggaran cetak";
const COLUMNS = ["Backlog", "In Progress", "Review", "Done"];
const TABS = [
  ["note", "Catatan"],
  ["board", "Board"],
  ["chat", "Chat"],
];
const ANSWERS = {
  "Ringkas catatan": "Rapat mingguan membahas peluncuran tanggal 14 dan brosur. Vendor cetak perlu dihubungi sebelum Jumat.",
  "Rapikan tulisan": "Peluncuran tetap tanggal 14. Hubungi vendor cetak paling lambat hari Jumat. Desain brosur sudah disetujui.",
  "Buat todolist": "[board]\nHubungi vendor cetak\nKirim desain brosur\nSiapkan acara peluncuran\n[/board]",
};

function NoteView({ draft, setDraft, send }) {
  const count = draft.split("\n").filter((line) => line.trim()).length;
  return (
    <div className="max-w-[40rem]">
      <h3 className="text-2xl">Rapat mingguan</h3>
      <p className="mt-4 text-secondary">
        Peluncuran tetap tanggal 14. Hubungi vendor cetak <span className="mark">sebelum Jumat</span>. Desain brosur sudah disetujui.
      </p>
      <div className="mt-4 rounded-lg border border-line bg-page px-4 py-3">
        <span className="text-sm text-muted">[board]</span>
        <textarea
          aria-label="Tugas di dalam catatan, satu per baris"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          rows={4}
          spellCheck={false}
          className="block w-full resize-none bg-transparent leading-7 outline-offset-4"
        />
        <span className="text-sm text-muted">[/board]</span>
      </div>
      <button type="button" onClick={send} disabled={!count} className="btn btn-primary mt-4 gap-2 disabled:opacity-50">
        Kirim {count} tugas ke Board
        <ArrowRight size={18} strokeWidth={1.5} aria-hidden />
      </button>
    </div>
  );
}

function BoardView({ cards, move, back }) {
  const [over, setOver] = useState(null);
  return (
    <>
      <div className="-mx-4 overflow-x-auto px-4 pb-2 sm:-mx-6 sm:px-6">
        <div className="grid min-w-[680px] grid-cols-4 gap-3">
          {COLUMNS.map((column, at) => (
            <section
              key={column}
              aria-label={column}
              onDragOver={(e) => {
                e.preventDefault();
                setOver(at);
              }}
              onDragLeave={() => setOver(null)}
              onDrop={(e) => {
                setOver(null);
                move(e.dataTransfer.getData("text/plain"), at);
              }}
              className={`min-h-64 rounded-lg p-2 transition-colors ${over === at ? "bg-field-soft" : "bg-page"}`}
            >
              <h3 className="flex justify-between px-2 pb-2 pt-1 font-sans text-sm font-medium">
                {column}
                <span className="tabular-nums text-muted">{cards.filter((c) => c.at === at).length}</span>
              </h3>
              <ul className="grid gap-2">
                {cards
                  .filter((c) => c.at === at)
                  .map((card) => (
                    <motion.li key={card.id} layoutId={card.id} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}>
                      <div
                        draggable
                        onDragStart={(e) => e.dataTransfer.setData("text/plain", card.id)}
                        className="cursor-grab rounded-lg border border-line bg-card p-3 text-[15px] leading-5"
                      >
                        {card.title}
                        {at < 3 && (
                          <button type="button" onClick={() => move(card.id, at + 1)} className="-mx-1 mt-1 flex min-h-8 items-center rounded px-1 text-left text-sm text-accent hover:underline">
                            Pindah ke {COLUMNS[at + 1]}
                          </button>
                        )}
                      </div>
                    </motion.li>
                  ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
      {!cards.length && (
        <button type="button" onClick={back} className="mt-3 min-h-11 text-accent hover:underline">
          Board masih kosong. Buka catatan lalu kirim tugasnya
        </button>
      )}
    </>
  );
}

function ChatView() {
  const [asked, setAsked] = useState([]);
  const left = Object.keys(ANSWERS).filter((q) => !asked.includes(q));
  return (
    <div className="flex min-h-72 max-w-[36rem] flex-col gap-3" aria-live="polite">
      <p className="self-start rounded-2xl bg-raised px-4 py-2">Halo! Mau dibantu apa untuk catatan ini?</p>
      {asked.map((q) => (
        <div key={q} className="contents">
          <p className="self-end rounded-2xl bg-field px-4 py-2 text-white">{q}</p>
          <p className="max-w-[90%] self-start whitespace-pre-line rounded-2xl bg-raised px-4 py-2">{ANSWERS[q]}</p>
        </div>
      ))}
      <div className="mt-auto flex flex-wrap gap-2 pt-3">
        {left.map((q) => (
          <button key={q} type="button" onClick={() => setAsked([...asked, q])} className="flex min-h-11 items-center gap-2 rounded-[10px] border border-line px-4 text-[15px] transition-colors hover:bg-raised">
            {q}
            <Send size={16} strokeWidth={1.5} className="text-muted" aria-hidden />
          </button>
        ))}
        {!left.length && (
          <button type="button" onClick={() => setAsked([])} className="min-h-11 rounded-[10px] border border-line px-4 text-[15px] hover:bg-raised">
            Hapus percakapan
          </button>
        )}
      </div>
      <p className="text-sm text-muted">Jawaban di sini contoh yang sudah ditulis. Di aplikasi, jawabannya datang dari ChatGPT.</p>
    </div>
  );
}

export default function Demo() {
  const [tab, setTab] = useState("note");
  const [draft, setDraft] = useState(START);
  const [cards, setCards] = useState([]);

  const send = () => {
    const titles = draft.split("\n").map((line) => line.trim()).filter(Boolean);
    setCards((old) => [...old, ...titles.map((title, i) => ({ id: `t${old.length + i}`, title, at: 0 }))]);
    setDraft("");
    setTab("board");
  };
  const move = (id, at) => setCards((old) => old.map((c) => (c.id === id ? { ...c, at } : c)));

  return (
    <section id="coba" className="wrap py-16 sm:py-24">
      <h2 className="title max-w-[18ch]">Tulis tugasnya, lalu kirim ke papan</h2>
      <p className="mt-4 max-w-[38rem] text-lg text-secondary">
        Baris di antara [board] dan [/board] berubah jadi kartu tugas. Ubah isinya, lalu coba kirim.
      </p>
      <MotionConfig reducedMotion="user">
        <div className="mt-10 overflow-hidden rounded-2xl border border-line bg-card shadow-[0_24px_60px_-24px_rgb(17_26_54/0.25)]">
          <div className="flex min-h-14 flex-wrap items-center gap-1 border-b border-line px-3" role="group" aria-label="Tampilan contoh">
            {TABS.map(([id, label]) => (
              <button
                key={id}
                type="button"
                aria-pressed={tab === id}
                onClick={() => setTab(id)}
                className={`min-h-11 rounded-lg px-4 text-[15px] transition-colors ${tab === id ? "bg-raised font-medium" : "text-secondary hover:bg-raised/60"}`}
              >
                {label}
                {id === "board" && cards.length > 0 && <span className="ml-2 tabular-nums text-muted">{cards.length}</span>}
              </button>
            ))}
          </div>
          <div className="grid md:grid-cols-[220px_1fr]">
            <aside className="hidden border-r border-line p-3 text-[15px] md:block" aria-hidden>
              {["Kerja", "Rumah", "Kuliah"].map((group, i) => (
                <div key={group}>
                  <p className="flex h-9 items-center gap-2 px-2 text-secondary">
                    <Folder size={16} strokeWidth={1.5} /> {group}
                  </p>
                  {i === 0 &&
                    ["Rapat mingguan", "Ide brosur"].map((note, j) => (
                      <p key={note} className={`ml-4 flex h-9 items-center gap-2 rounded-lg px-2 ${j === 0 ? "bg-raised" : "text-secondary"}`}>
                        <FileText size={16} strokeWidth={1.5} /> {note}
                      </p>
                    ))}
                </div>
              ))}
            </aside>
            <div className="min-h-[440px] min-w-0 p-4 sm:p-6">
              {tab === "note" && <NoteView draft={draft} setDraft={setDraft} send={send} />}
              {tab === "board" && <BoardView cards={cards} move={move} back={() => { setDraft(START); setTab("note"); }} />}
              {tab === "chat" && <ChatView />}
            </div>
          </div>
        </div>
      </MotionConfig>
    </section>
  );
}
