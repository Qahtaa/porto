"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

const items = [
  ["perkenalan", "Perkenalan"],
  ["sertifikat", "Sertifikat"], ["testimoni", "Testimoni"], ["kontak", "Kontak"],
];

export default function Navbar({ name }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const bar = document.getElementById("ki");
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - innerHeight;
      if (bar) bar.style.width = `${h > 0 ? (scrollY / h) * 100 : 0}%`;
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" }
    );
    items.forEach(([id]) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => { removeEventListener("scroll", onScroll); io.disconnect(); };
  }, []);

  return (
    <>
      <div id="ki" className="ki" aria-hidden="true" />
      <header className="nav">
        <div className="wrap">
          <Link href="/" className="brand"><span className="seal"></span>{name}</Link>
          <ul className={`links ${open ? "open" : ""}`}>
            {items.map(([id, label]) => (
              <li key={id}><Link href={`/#${id}`} className={active === id ? "on" : ""} onClick={() => setOpen(false)}>{label}</Link></li>
            ))}
            <li><Link href="/cv" onClick={() => setOpen(false)}>CV</Link></li>
          </ul>
          <div style={{ display: "flex", gap: 8 }}>
            <button className="menu-btn" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? "Tutup" : "Menu"}</button>
          </div>
        </div>
      </header>
    </>
  );
}
