import { PageShell } from "@/components/PageShell";
import {
  labels as l,
  nav,
  hero,
  homeQuestions,
  trust,
  services,
  reviews,
  pics,
} from "@/content/site";
import { Gallery } from "@/components/Gallery";
import { Button, Steps, FAQ } from "@/components/sections";
import {
  Hammer,
  ScanLine,
  ClipboardList,
  CalendarCheck,
  ShieldCheck,
} from "lucide-react";
function Cards() {
  return (
    <div className="grid">
      {services.map((s) => (
        <article key={s.slug}>
          <a href={"/hizmetler/" + s.slug}>
            <figure>
              <img src={s.cardPic} alt={s.name} />
            </figure>
            <h3>{s.name}</h3>
          </a>
          <p>{s.desc}</p>
          <div className="row">
            <a href={"/hizmetler/" + s.slug}>{l.more} ↗</a>
            <a href="/iletisim">{l.quote}</a>
          </div>
        </article>
      ))}
    </div>
  );
}
export default function Home() {
  return (
    <PageShell id="">
      <section className="hero">
        <img src={pics.hero} alt="" fetchPriority="high" />
        <div>
          <div className="badges">
            <span>
              <ScanLine />
              {hero[0]}
            </span>
            <span>
              <Hammer />
              {hero[4]}
            </span>
          </div>
          <h1>
            {hero[1]}
            <br />
            {hero[2]}
          </h1>
          <p>{hero[3]}</p>
          <div className="actions">
            <a className="btn primary" href="/iletisim">
              {hero[5]}
            </a>
            <a href="#hizmetler" className="btn ghost">
              {l.see}
            </a>
          </div>
        </div>
      </section>
      <div className="trust">
        {trust.map(([t, d], i) => {
          const Icon = [ScanLine, ClipboardList, CalendarCheck, ShieldCheck][i];
          return (
            <div key={t}>
              <Icon />
              <div>
                <strong>{t}</strong>
                {d}
              </div>
            </div>
          );
        })}
      </div>
      <section id="hizmetler">
        <div className="row">
          <h2>{l.see}</h2>
          <Button title={nav.hizmetler} to="/hizmetler" />
        </div>
        <Cards />
      </section>
      <Steps />
      <section className="split">
        <figure>
          <img src={pics.why} alt={l.why} />
        </figure>
        <div>
          <h2>{l.why}</h2>
          <p>{l.whyText}</p>
          <Button />
        </div>
      </section>
      <section>
        <div className="row">
          <h2>{l.works}</h2>
          <Button title={nav.galeri} to="/galeri" />
        </div>
        <Gallery home />
      </section>
      <section>
        <h2>{l.reviews}</h2>
        <div className="pair">
          {reviews.map((r) => (
            <article key={r}>“{r}”</article>
          ))}
        </div>
      </section>
      <section>
        <h2>{l.faq}</h2>
        <FAQ items={homeQuestions} />
        <Button title={nav.sss} to="/sss" />
      </section>
    </PageShell>
  );
}
