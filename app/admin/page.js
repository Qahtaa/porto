"use client";
import { useEffect, useState } from "react";

const TABS = ["Profil", "Keterampilan", "Sertifikat", "Dunia saya", "Kontak", "Testimoni", "CV"];

function Field({ label, value, onChange, area, type = "text" }) {
  const Tag = area ? "textarea" : "input";
  return (
    <label className="f">{label}
      <Tag type={type} value={value ?? ""} onChange={(e) => onChange(e.target.value)} />
    </label>
  );
}

function Upload({ label, value, onChange, accept = "image/*" }) {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  async function pick(e) {
    const file = e.target.files[0];
    if (!file) return;
    setBusy(true); setErr("");
    const fd = new FormData(); fd.append("file", file);
    const res = await fetch("/api/upload", { method: "POST", body: fd });
    const json = await res.json();
    setBusy(false);
    if (!res.ok) return setErr(json.error);
    onChange(json.url);
  }
  const isImg = accept.startsWith("image");
  return (
    <div className="f">{label}
      {value && (isImg ? <img className="thumb" src={value} alt="" /> : <a href={value} target="_blank">Lihat file saat ini</a>)}
      <input type="file" accept={accept} onChange={pick} />
      {busy && <span className="msg">Mengunggah…</span>}
      {err && <span className="msg err">{err}</span>}
    </div>
  );
}

function List({ items, onChange, blank, addLabel, render }) {
  const set = (i, patch) => onChange(items.map((x, j) => (j === i ? { ...x, ...patch } : x)));
  return (
    <>
      {items.map((it, i) => (
        <div className="item" key={i}>
          {render(it, (patch) => set(i, patch))}
          <div><button type="button" className="btn small danger" onClick={() => onChange(items.filter((_, j) => j !== i))}>Hapus</button></div>
        </div>
      ))}
      <div><button type="button" className="btn ghost small" onClick={() => onChange([...items, blank])}>{addLabel}</button></div>
    </>
  );
}

export default function Admin() {
  const [data, setData] = useState(null);
  const [authed, setAuthed] = useState(false);
  const [pw, setPw] = useState("");
  const [tab, setTab] = useState("Profil");
  const [msg, setMsg] = useState({ text: "", err: false });

  useEffect(() => {
    fetch("/api/data").then((r) => r.json()).then(setData);
    // cek sesi: PUT tanpa perubahan tidak dilakukan; cukup coba login saat disimpan
    setAuthed(document.cookie.includes("admin=") || false);
  }, []);

  async function login(e) {
    e.preventDefault();
    const res = await fetch("/api/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password: pw }) });
    if (res.ok) { setAuthed(true); setMsg({ text: "" }); }
    else setMsg({ text: "Password salah", err: true });
  }

  async function logout() {
    await fetch("/api/login", { method: "DELETE" });
    setAuthed(false);
  }

  async function save() {
    const res = await fetch("/api/data", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
    if (res.status === 401) { setAuthed(false); return; }
    setMsg(res.ok ? { text: "Perubahan disimpan" } : { text: "Gagal menyimpan", err: true });
  }

  if (!data) return <p style={{ padding: 40 }}>Memuat…</p>;

  if (!authed)
    return (
      <form className="login" onSubmit={login}>
        <h1>Masuk admin</h1>
        <Field label="Password" type="password" value={pw} onChange={setPw} />
        <button className="btn">Masuk</button>
        {msg.text && <p className={`msg ${msg.err ? "err" : ""}`}>{msg.text}</p>}
      </form>
    );

  const up = (key, val) => setData({ ...data, [key]: val });
  const upIn = (key, patch) => up(key, { ...data[key], ...patch });
  const { profile, skills, certificates, contacts, testimonials, cv, interests = [] } = data;

  return (
    <div className="wrap admin">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1>Halaman admin</h1>
        <div className="actions" style={{ margin: 0 }}>
          <a className="btn ghost small" href="/">Lihat situs</a>
          <button className="btn ghost small" onClick={logout}>Keluar</button>
        </div>
      </div>

      <div className="tabs" role="tablist">
        {TABS.map((t) => <button key={t} role="tab" className={`tab ${tab === t ? "on" : ""}`} onClick={() => setTab(t)}>{t}</button>)}
      </div>

      <div className="panel">
        {tab === "Profil" && <>
          <Upload label="Foto diri" value={profile.photo} onChange={(v) => upIn("profile", { photo: v })} />
          <Field label="Nama" value={profile.name} onChange={(v) => upIn("profile", { name: v })} />
          <Field label="Jabatan / profesi" value={profile.title} onChange={(v) => upIn("profile", { title: v })} />
          <Field label="Lokasi" value={profile.location} onChange={(v) => upIn("profile", { location: v })} />
          <Field label="Perkenalan singkat" area value={profile.bio} onChange={(v) => upIn("profile", { bio: v })} />
        </>}

        {tab === "Keterampilan" && <List items={skills} onChange={(v) => up("skills", v)} blank={{ name: "", level: 50 }} addLabel="Tambah keterampilan"
          render={(s, set) => <div className="grid2">
            <Field label="Nama keterampilan" value={s.name} onChange={(v) => set({ name: v })} />
            <Field label="Tingkat (0–100)" type="number" value={s.level} onChange={(v) => set({ level: Math.min(100, Math.max(0, Number(v))) })} />
          </div>} />}

        {tab === "Sertifikat" && <List items={certificates} onChange={(v) => up("certificates", v)} blank={{ title: "", issuer: "", year: "", image: "", url: "" }} addLabel="Tambah sertifikat"
          render={(c, set) => <>
            <Upload label="Gambar sertifikat" value={c.image} onChange={(v) => set({ image: v })} />
            <Field label="Nama sertifikat" value={c.title} onChange={(v) => set({ title: v })} />
            <div className="grid2">
              <Field label="Penerbit" value={c.issuer} onChange={(v) => set({ issuer: v })} />
              <Field label="Tahun" value={c.year} onChange={(v) => set({ year: v })} />
            </div>
            <Field label="Tautan verifikasi (opsional)" value={c.url} onChange={(v) => set({ url: v })} />
          </>} />}

        {tab === "Dunia saya" && <>
          <Field label="Kalimat manifesto" value={data.manifesto} onChange={(v) => up("manifesto", v)} />
          <List items={interests} onChange={(v) => up("interests", v)} blank={{ name: "", desc: "" }} addLabel="Tambah minat"
            render={(x, set) => <>
              <Field label="Nama (bela diri, kegiatan anti-mainstream, dll.)" value={x.name} onChange={(v) => set({ name: v })} />
              <Field label="Cerita singkat" area value={x.desc} onChange={(v) => set({ desc: v })} />
            </>} />
        </>}

        {tab === "Kontak" && <>
          <Field label="Email" value={contacts.email} onChange={(v) => upIn("contacts", { email: v })} />
          <Field label="WhatsApp (format 628xxx, tanpa +)" value={contacts.whatsapp} onChange={(v) => upIn("contacts", { whatsapp: v })} />
          <Field label="Tautan LinkedIn" value={contacts.linkedin} onChange={(v) => upIn("contacts", { linkedin: v })} />
          <Field label="Tautan GitHub" value={contacts.github} onChange={(v) => upIn("contacts", { github: v })} />
          <Field label="Tautan Instagram" value={contacts.instagram} onChange={(v) => upIn("contacts", { instagram: v })} />
        </>}

        {tab === "Testimoni" && <List items={testimonials} onChange={(v) => up("testimonials", v)} blank={{ name: "", role: "", text: "" }} addLabel="Tambah testimoni"
          render={(t, set) => <>
            <div className="grid2">
              <Field label="Nama pemberi testimoni" value={t.name} onChange={(v) => set({ name: v })} />
              <Field label="Peran / perusahaan" value={t.role} onChange={(v) => set({ role: v })} />
            </div>
            <Field label="Isi testimoni" area value={t.text} onChange={(v) => set({ text: v })} />
          </>} />}

        {tab === "CV" && <>
          <Upload label="File CV (PDF)" accept="application/pdf" value={cv.file} onChange={(v) => upIn("cv", { file: v })} />
          <Field label="Ringkasan" area value={cv.summary} onChange={(v) => upIn("cv", { summary: v })} />
          <h3>Pengalaman</h3>
          <List items={cv.experience} onChange={(v) => upIn("cv", { experience: v })} blank={{ role: "", company: "", period: "", desc: "" }} addLabel="Tambah pengalaman"
            render={(e, set) => <>
              <div className="grid2">
                <Field label="Posisi" value={e.role} onChange={(v) => set({ role: v })} />
                <Field label="Perusahaan" value={e.company} onChange={(v) => set({ company: v })} />
              </div>
              <Field label="Periode" value={e.period} onChange={(v) => set({ period: v })} />
              <Field label="Deskripsi" area value={e.desc} onChange={(v) => set({ desc: v })} />
            </>} />
          <h3>Pendidikan</h3>
          <List items={cv.education} onChange={(v) => upIn("cv", { education: v })} blank={{ school: "", major: "", period: "" }} addLabel="Tambah pendidikan"
            render={(e, set) => <>
              <Field label="Sekolah / universitas" value={e.school} onChange={(v) => set({ school: v })} />
              <div className="grid2">
                <Field label="Jurusan" value={e.major} onChange={(v) => set({ major: v })} />
                <Field label="Periode" value={e.period} onChange={(v) => set({ period: v })} />
              </div>
            </>} />
        </>}
      </div>

      <div className="bar-save">
        <button className="btn" onClick={save}>Simpan perubahan</button>
        {msg.text && <span className={`msg ${msg.err ? "err" : ""}`}>{msg.text}</span>}
      </div>
    </div>
  );
}
