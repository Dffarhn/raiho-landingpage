"use client";

import dynamic from "next/dynamic";
import { Component, useEffect, useRef, useState } from "react";

const Scene = dynamic(() => import("./Scene"), { ssr: false });

/** 3D hanya hiasan penjelas: bila WebGL gagal, teks halaman tetap lengkap. */
class Quiet extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

/** Kanvas dimuat saat hampir terlihat dan berhenti menggambar saat keluar layar. */
export default function Stage({ label, className = "", ...scene }) {
  const box = useRef(null);
  const [near, setNear] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const watcher = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
        if (entry.isIntersecting) setNear(true);
      },
      { rootMargin: "240px" },
    );
    watcher.observe(box.current);
    return () => watcher.disconnect();
  }, []);

  return (
    <div ref={box} role="img" aria-label={label} className={`relative touch-pan-y ${className}`}>
      <Quiet>{near && <Scene visible={visible} {...scene} />}</Quiet>
    </div>
  );
}
