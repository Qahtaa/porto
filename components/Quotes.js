"use client";
import { useRef, useState } from "react";

export default function Quotes({ items }) {
  const [i, setI] = useState(0);
  const x0 = useRef(null);
  if (!items.length) return <p>Belum ada testimoni.</p>;
  const go = (d) => setI((i + d + items.length) % items.length);
  const t = items[i];
  return (
    <div tabIndex={0} onKeyDown={(e) => { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); }}
      onPointerDown={(e) => (x0.current = e.clientX)}
      onPointerUp={(e) => { const d = e.clientX - x0.current; if (Math.abs(d) > 50) go(d < 0 ? 1 : -1); }}>
      <div className="quote-box" aria-live="polite">
        <p>{t.text}</p>
        <footer>{t.name}{t.role && `, ${t.role}`}</footer>
      </div>
      <div className="q-nav">
        <button className="btn small ghost" onClick={() => go(-1)} aria-label="Sebelumnya">Sebelumnya</button>
        <button className="btn small" onClick={() => go(1)} aria-label="Berikutnya">Berikutnya</button>
        <div className="dots">{items.map((_, j) => <button key={j} className={`dot ${j === i ? "on" : ""}`} onClick={() => setI(j)} aria-label={`Testimoni ${j + 1}`} />)}</div>
      </div>
    </div>
  );
}
