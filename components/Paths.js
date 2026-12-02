"use client";
import { useState } from "react";

export default function Paths({ paths }) {
  const cats = ["Semua", ...new Set(paths.map((p) => p.category).filter(Boolean))];
  const [cat, setCat] = useState("Semua");
  const list = cat === "Semua" ? paths : paths.filter((p) => p.category === cat);
  return (
    <div>
      <div className="chips" role="group" aria-label="Filter kategori">
        {cats.map((c) => <button key={c} className={`chip ${cat === c ? "on" : ""}`} aria-pressed={cat === c} onClick={() => setCat(c)}>{c}</button>)}
      </div>
      <div className="paths">
        {list.map((p, i) => (
          <article className="path" key={p.name + i}>
            <small>{p.category}</small>
            <h3>{p.name}</h3>
            <p>{p.desc}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
