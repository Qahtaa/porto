"use client";
import { useEffect, useRef, useState } from "react";

export function ScrollBar() {
  const ref = useRef(null);
  useEffect(() => {
    const f = () => {
      const h = document.documentElement;
      const p = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight);
      if (ref.current) ref.current.style.width = p * 100 + "%";
    };
    f(); window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  return <div id="progress" ref={ref} aria-hidden="true" />;
}

export function Marquee({ words }) {
  const row = words.flatMap((w, i) => [<span key={"a" + i}>{w}</span>, <b key={"b" + i}>✕</b>]);
  return <div className="marquee" aria-hidden="true"><div>{row}{row}{row}{row}</div></div>;
}

export function PunchBag() {
  const [hits, setHits] = useState(0);
  const [pop, setPop] = useState("");
  const [swing, setSwing] = useState(false);
  const words = ["DUK!", "BUGH!", "HIAA!", "OSS!"];
  function punch() {
    const n = hits + 1;
    setHits(n); setSwing(false);
    requestAnimationFrame(() => setSwing(true));
    setPop(n % 10 === 0 ? "SABUK NAIK!" : words[Math.floor(Math.random() * words.length)]);
  }
  return (
    <div className="bagbox">
      <button className={`bag ${swing ? "hit" : ""}`} onClick={punch} aria-label="Pukul samsak"><i /><b /></button>
      <div>
        <div className="pop" aria-live="polite">{pop}</div>
        <small>{hits === 0 ? "Coba pukul samsaknya" : `${hits} pukulan`}</small>
      </div>
    </div>
  );
}

const BELTS = [["Putih", "#fff"], ["Kuning", "#e6c93a"], ["Hijau", "#3d8b4f"], ["Cokelat", "#7a4a25"], ["Hitam", "#000"]];

export function Skills({ skills }) {
  const [on, setOn] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setOn(true), { threshold: 0.2 });
    ref.current && io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref}>
      {skills.map((s, i) => {
        const [name, color] = BELTS[Math.min(4, Math.floor(s.level / 20))];
        return (
          <div className="skill" key={i}>
            <div className="row"><span>{s.name}</span><span className="belt"><i style={{ background: color }} />Sabuk {name}</span></div>
            <div className="bar"><i style={{ width: on ? s.level + "%" : 0 }} /></div>
          </div>
        );
      })}
    </div>
  );
}

export function Certs({ items }) {
  const [open, setOpen] = useState(null);
  useEffect(() => {
    const k = (e) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);
  return (
    <>
      <div className="certs">
        {items.map((x, i) => (
          <button key={i} className="cert" onClick={() => setOpen(x)}>
            {x.image ? <img src={x.image} alt={x.title} /> : <div className="noimg" />}
            <div className="t"><h3>{x.title}</h3><p>{x.issuer}{x.year && `, ${x.year}`}</p></div>
          </button>
        ))}
      </div>
      {open && (
        <div className="lightbox" role="dialog" aria-modal="true" onClick={() => setOpen(null)}>
          <div onClick={(e) => e.stopPropagation()}>
            {open.image && <img src={open.image} alt={open.title} />}
            <h3>{open.title}</h3>
            <p>{open.issuer}{open.year && `, ${open.year}`}</p>
            <div className="actions">
              {open.url && <a className="btn small" href={open.url} target="_blank" rel="noreferrer">Verifikasi</a>}
              <button className="btn small ghost" onClick={() => setOpen(null)}>Tutup</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export function World({ items }) {
  const [i, setI] = useState(0);
  return (
    <div className="world">
      {items.map((x, n) => (
        <div key={n} className={`acc ${i === n ? "open" : ""}`}>
          <button aria-expanded={i === n} onClick={() => setI(i === n ? -1 : n)}>{x.name}<span>+</span></button>
          {i === n && <p>{x.desc}</p>}
        </div>
      ))}
    </div>
  );
}

export function Quotes({ items }) {
  const [i, setI] = useState(0);
  const t = items[i];
  if (!t) return <p>Belum ada testimoni.</p>;
  const go = (d) => setI((i + d + items.length) % items.length);
  return (
    <div>
      <blockquote className="quote" aria-live="polite">“{t.text}”<footer>{t.name}{t.role && `, ${t.role}`}</footer></blockquote>
      <div className="qnav">
        <button className="btn small ghost" onClick={() => go(-1)}>Sebelumnya</button>
        <button className="btn small" onClick={() => go(1)}>Berikutnya</button>
        <span>{i + 1} / {items.length}</span>
      </div>
    </div>
  );
}

export function ContactForm({ whatsapp, email }) {
  const [name, setName] = useState("");
  const [msg, setMsg] = useState("");
  const text = encodeURIComponent(`Halo, saya ${name}. ${msg}`);
  const ok = name.trim() && msg.trim();
  return (
    <div className="cform">
      <label className="f">Nama<input value={name} onChange={(e) => setName(e.target.value)} /></label>
      <label className="f">Pesan<textarea value={msg} onChange={(e) => setMsg(e.target.value)} /></label>
      <div className="actions" style={{ margin: 0 }}>
        {whatsapp && <a className="btn" aria-disabled={!ok} style={{ opacity: ok ? 1 : .5, pointerEvents: ok ? "auto" : "none" }} href={`https://wa.me/${whatsapp}?text=${text}`} target="_blank" rel="noreferrer">Kirim lewat WhatsApp</a>}
        {email && <a className="btn ghost" style={{ opacity: ok ? 1 : .5, pointerEvents: ok ? "auto" : "none" }} href={`mailto:${email}?subject=Halo&body=${text}`}>Kirim lewat email</a>}
      </div>
    </div>
  );
}

export function ThemeToggle() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    try { if (localStorage.getItem("theme") === "dark") { setDark(true); document.documentElement.dataset.theme = "dark"; } } catch {}
  }, []);
  function toggle() {
    const d = !dark; setDark(d);
    document.documentElement.dataset.theme = d ? "dark" : "light";
    try { localStorage.setItem("theme", d ? "dark" : "light"); } catch {}
  }
  return <button onClick={toggle}>{dark ? "Mode terang" : "Mode gelap"}</button>;
}
