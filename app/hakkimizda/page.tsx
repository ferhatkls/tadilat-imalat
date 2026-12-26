import { PageShell } from "@/components/PageShell";
import { labels as l, about, pics } from "@/content/site";
export default function Page() {
  return (
    <PageShell id="hakkimizda" description={l.aboutIntro}>
      {about.map(([t, d], i) => (
        <section className="split" key={t}>
          <figure>
            <img src={pics.about[i]} alt={t} />
          </figure>
          <div>
            <small>{l.preview}</small>
            <h2>{t}</h2>
            <p>{d}</p>
          </div>
        </section>
      ))}
    </PageShell>
  );
}
