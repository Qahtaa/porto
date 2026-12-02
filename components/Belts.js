"use client";
import { useEffect, useRef, useState } from "react";

const BELTS = [
  [0, "Putih", "#F2F2F2"], [15, "Kuning", "#F2C94C"], [30, "Oranye", "#F2994A"],
  [45, "Hijau", "#3FA66B"], [60, "Biru", "#2D6BD6"], [75, "Cokelat", "#7B4B2A"], [90, "Hitam", "#1A1A1A"],
];
const beltOf = (l) => [...BELTS].reverse().find((b) => l >= b[0]);

export default function Belts({ skills }) {
  const [open, setOpen] = useState(null);
  const [shown, setShown] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setShown(true), { threshold: 0.2 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref}>
      {skills.length === 0 && <p>Belum ada keterampilan.</p>}
      {skills.map((s, i) => {
        const [, label, color] = beltOf(s.level);
        return (
          <button key={i} className="belt-item" aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}>
            <div className="belt-row"><span>{s.name}</span><span>Sabuk {label}{s.level >= 90 ? " (Dan)" : ""}, {s.level}%</span></div>
            <div className="track"><div className="fill" style={{ width: shown ? `${s.level}%` : "0%", background: color }} /></div>
            {open === i && <p className="note">{s.note || "Klik lagi untuk menutup."}</p>}
          </button>
        );
      })}
      <p style={{ color: "var(--muted)", fontSize: ".9rem" }}>Klik sebuah keterampilan untuk melihat catatannya.</p>
    </div>
  );
}
