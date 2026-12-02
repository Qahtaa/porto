import { getData } from "@/lib/db";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const dynamic = "force-dynamic";
export const metadata = { title: "CV" };

export default async function CV() {
  const { profile, cv, contacts } = await getData();
  return (
    <>
      <Navbar name={profile.name} />
      <main>
        <div className="wrap cv-head">
          <h1>{profile.name}</h1>
          <p className="role" style={{ color: "var(--forest)", fontWeight: 600, margin: "8px 0" }}>{profile.title}</p>
          <p style={{ color: "var(--muted)" }}>{contacts.email}{profile.location && `, ${profile.location}`}</p>
          {cv.file && <div className="actions"><a className="btn" href={cv.file} target="_blank" rel="noreferrer" download>Unduh CV (PDF)</a></div>}
        </div>

        <section className="section">
          <div className="wrap"><h2>Ringkasan</h2><p>{cv.summary}</p></div>
        </section>
        <section className="section">
          <div className="wrap">
            <h2>Pengalaman</h2>
            <div>
              {cv.experience.map((e, i) => (
                <div className="entry" key={i}>
                  <h3>{e.role}, {e.company}</h3>
                  <p className="meta">{e.period}</p>
                  <p>{e.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="section">
          <div className="wrap">
            <h2>Pendidikan</h2>
            <div>
              {cv.education.map((e, i) => (
                <div className="entry" key={i}>
                  <h3>{e.school}</h3>
                  <p className="meta">{e.period}</p>
                  <p>{e.major}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer name={profile.name} />
    </>
  );
}
