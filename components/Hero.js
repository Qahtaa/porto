"use client";
import { useRef, useState } from "react";

const WORDS = ["DUAK!", "HIAH!", "BRAK!", "TAK!", "HAJAR!", "OSS!"];

export default function Hero({ profile }) {
  const [hits, setHits] = useState([]);
  const [combo, setCombo] = useState(0);
  const [best, setBest] = useState(0);
  const [jolt, setJolt] = useState(false);
  const ref = useRef(null);
  const n = useRef(0);
  const c = useRef(0);
  const timer = useRef();

  function strike(x, y) {
    const id = ++n.current;
    setHits((h) => [...h.slice(-5), { id, x, y, word: WORDS[id % WORDS.length] }]);
    setTimeout(() => setHits((h) => h.filter((i) => i.id !== id)), 700);
    c.current += 1;
    setCombo(c.current);
    setBest((b) => Math.max(b, c.current));
    setJolt(true);
    setTimeout(() => setJolt(false), 90);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => { c.current = 0; setCombo(0); }, 1500);
  }

  function onDown(e) {
    if (e.target.closest("a,button")) return;
    const r = ref.current.getBoundingClientRect();
    strike(e.clientX - r.left, e.clientY - r.top);
  }

  function byButton() {
    const r = ref.current.getBoundingClientRect();
    strike(r.width / 2 + Math.random() * 200 - 100, r.height / 2 + Math.random() * 120 - 60);
  }

  return (
    <section id="perkenalan" className="hero" ref={ref} onPointerDown={onDown}>
      {hits.map((h) => (
        <div key={h.id} className="splat" style={{ left: h.x, top: h.y }} aria-hidden="true"><span>{h.word}</span></div>
      ))}
      {combo > 1 && <div className="combo" aria-live="polite">Kombo x{combo}</div>}
      <div className="wrap">
        <div>
          {profile.tagline && <span className="tag">{profile.tagline}</span>}
          <h1>{profile.name}</h1>
          <p className="role">{profile.title}</p>
          <p className="bio">{profile.bio}</p>
          {profile.location && <p className="loc">{profile.location}</p>}
          <div className="actions">
            <a className="btn" href="#kontak">Hubungi saya</a>
            <a className="btn ghost" href="/cv">Lihat CV</a>
            <button className="btn ghost" onClick={byButton}>Pukul!</button>
          </div>
          <p className="hint">Klik di mana saja pada bagian ini untuk memukul. Kombo terbaik: {best}</p>
        </div>
        <div className={`photo ${jolt ? "jolt" : ""}`}>
          {profile.photo ? <img src={profile.photo} alt={`Foto ${profile.name}`} /> : <div className="ph">{profile.name[0]}</div>}
        </div>
      </div>
    </section>
  );
}
