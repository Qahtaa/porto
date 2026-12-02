import { getData } from "@/lib/db";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ScrollBar, Marquee, PunchBag, Skills, Certs, Quotes, ContactForm } from "@/components/Interactive";

export const dynamic = "force-dynamic";

export default async function Home() {
  const { profile, skills, certificates, contacts: c, testimonials, interests = [], manifesto } = await getData();
  const rows = [
    c.email && ["Email", `mailto:${c.email}`, c.email],
    c.whatsapp && ["WhatsApp", `https://wa.me/${c.whatsapp}`, `+${c.whatsapp}`],
    c.linkedin && ["LinkedIn", c.linkedin, c.linkedin],
    c.github && ["GitHub", c.github, c.github],
    c.instagram && ["Instagram", c.instagram, c.instagram],
  ].filter(Boolean);
  const words = interests.map((x) => x.name);

  return (
    <>
      <ScrollBar />
      <Navbar name={profile.name} />
      <main>
        <section id="perkenalan" className="hero">
          <div className="wrap">
            <div>
              <h1>{profile.name}</h1>
              <p className="role">{profile.title}</p>
              <p>{profile.bio}</p>
              {manifesto && <p className="loc"><b>{manifesto}</b></p>}
              {profile.location && <p className="loc">{profile.location}</p>}
              <div className="actions">
                <a className="btn" href="#kontak">Hubungi saya</a>
                <a className="btn ghost" href="/cv">Lihat CV</a>
              </div>
              <PunchBag />
            </div>
            <div className="photo">
              {profile.photo ? <img src={profile.photo} alt={`Foto ${profile.name}`} /> : <div className="ph">{profile.name[0]}</div>}
              <div className="stamp" aria-hidden="true">武</div>
            </div>
          </div>
        </section>

        {words.length > 0 && <Marquee words={words} />}

        <section id="keterampilan" className="section">
          <div className="wrap"><h2>Keterampilan</h2><Skills skills={skills} /></div>
        </section>

        <section id="sertifikat" className="section">
          <div className="wrap"><h2>Sertifikat</h2>{certificates.length ? <Certs items={certificates} /> : <p>Belum ada sertifikat.</p>}</div>
        </section>

        <section id="testimoni" className="section">
          <div className="wrap"><h2>Testimoni</h2><Quotes items={testimonials} /></div>
        </section>

        <section id="kontak" className="section">
          <div className="wrap">
            <h2>Kontak</h2>
            <div>
              <ul className="contact-list">
                {rows.map(([label, href, text]) => (
                  <li key={label}><span>{label}</span><a href={href} target="_blank" rel="noreferrer">{text}</a></li>
                ))}
              </ul>
              <ContactForm whatsapp={c.whatsapp} email={c.email} />
            </div>
          </div>
        </section>
      </main>
      <Footer name={profile.name} />
    </>
  );
}
