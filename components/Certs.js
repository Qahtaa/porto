"use client";
import { useEffect, useState } from "react";

export default function Certs({ items }) {
  const [sel, setSel] = useState(null);
  useEffect(() => {
    const k = (e) => e.key === "Escape" && setSel(null);
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, []);
  if (!items.length) return <p>Belum ada sertifikat.</p>;
  return (
    <>
      <div className="certs">
        {items.map((x, i) => (
          <button key={i} className="cert" onClick={() => setSel(x)}>
            {x.image ? <img src={x.image} alt={x.title} /> : <div className="noimg">★</div>}
            <div className="t"><h3>{x.title}</h3><p>{x.issuer}{x.year && `, ${x.year}`}</p></div>
          </button>
        ))}
      </div>
      {sel && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={sel.title} onClick={() => setSel(null)}>
          <div className="box" onClick={(e) => e.stopPropagation()}>
            {sel.image && <img src={sel.image} alt={sel.title} />}
            <h3 style={{ marginTop: 12 }}>{sel.title}</h3>
            <p>{sel.issuer}{sel.year && `, ${sel.year}`}</p>
            <div className="actions" style={{ marginTop: 14 }}>
              {sel.url && <a className="btn small" href={sel.url} target="_blank" rel="noreferrer">Verifikasi</a>}
              <button className="btn ghost small" onClick={() => setSel(null)}>Tutup</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
