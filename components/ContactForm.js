"use client";
import { useState } from "react";

export default function ContactForm() {
  const [f, setF] = useState({ name: "", email: "", message: "", website: "" });
  const [st, setSt] = useState({ text: "", err: false });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  async function send(e) {
    e.preventDefault();
    setSt({ text: "Mengirim…" });
    const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(f) });
    const json = await res.json();
    if (res.ok) { setSt({ text: "Pesan terkirim. Terima kasih!" }); setF({ name: "", email: "", message: "", website: "" }); }
    else setSt({ text: json.error || "Gagal mengirim", err: true });
  }

  return (
    <form className="cform" onSubmit={send}>
      <h3>Kirim pesan</h3>
      <label className="f">Nama<input required value={f.name} onChange={set("name")} /></label>
      <label className="f">Email (opsional)<input type="email" value={f.email} onChange={set("email")} /></label>
      <label className="f">Pesan<textarea required value={f.message} onChange={set("message")} /></label>
      <input className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" value={f.website} onChange={set("website")} />
      <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
        <button className="btn">Kirim pesan</button>
        {st.text && <span className={`msg ${st.err ? "err" : ""}`} role="status">{st.text}</span>}
      </div>
    </form>
  );
}
