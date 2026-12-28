import Nav from "../Nav";
import Stage from "../three/Stage";
import { DOWNLOAD_URL } from "../../lib";

export default function Hero() {
  return (
    <div className="on-field relative overflow-hidden bg-field">
      <Nav onField />
      <section className="wrap relative grid min-h-[calc(100svh-64px)] content-center gap-8 pb-40 pt-10 lg:grid-cols-[1.02fr_1fr] lg:items-center lg:pb-44">
        <div className="rise relative z-10">
          <h1 className="text-[clamp(2.5rem,1.3rem+4.6vw,4.5rem)] leading-[1.03] tracking-[-0.03em]">
            Catatan yang langsung jadi daftar kerja
          </h1>
          <p className="mt-6 max-w-[34rem] text-lg leading-[1.6] text-white/90">
            Raiho menyatukan catatan, papan tugas, vault, dan chat AI dalam satu aplikasi Windows. Ditulis dengan Rust, cukup dengan RAM 46 MB, dan semua filenya tersimpan di foldermu sendiri.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#unduh" className="btn btn-paper">
              {DOWNLOAD_URL ? "Unduh untuk Windows" : "Minta versi Windows"}
            </a>
            <a href="#coba" className="btn btn-line">
              Coba di halaman ini
            </a>
          </div>
        </div>
        <Stage
          model="tile"
          label="Logo Raiho dalam bentuk tiga dimensi: pita kertas putih yang berpilin di atas ubin biru"
          className="-mx-6 h-[360px] sm:h-[460px] lg:-my-20 lg:ml-0 lg:-mr-40 lg:h-[780px]"
          size={1.12}
          turn={-0.42}
          tilt={0.16}
          height={0.2}
          distance={6.1}
          wall
        />
      </section>
      {/* Pita dari logo menjadi tepi bawah layar pertama. */}
      <svg aria-hidden viewBox="0 0 1440 200" preserveAspectRatio="none" className="absolute inset-x-0 bottom-[-1px] h-28 w-full text-page sm:h-40">
        <path fill="currentColor" d="M0 200V150C170 40 330 20 520 78C700 132 830 176 1010 138C1190 100 1300 50 1440 0V200Z" />
      </svg>
    </div>
  );
}
