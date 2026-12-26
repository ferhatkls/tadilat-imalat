import { PageShell } from "@/components/PageShell";
import { Button } from "@/components/sections";
import { labels as l, tel, phone, wa, mail } from "@/content/site";
export default function Page() {
  return (
    <PageShell id="iletisim" description={l.contactIntro}>
      <>
        <section>
          <h2>{l.channels}</h2>
          <p>{l.demo}</p>
          <div className="grid">
            {[
              [tel, phone],
              [wa, l.chat],
              ["mailto:" + mail, mail],
            ].map(([url, t]) => (
              <Button key={t} title={t} to={url} />
            ))}
          </div>
        </section>
        <section className="pair">
          <div>
            <h2>{l.hours}</h2>
            <p>{l.time}</p>
            <h3>{l.location}</h3>
          </div>
          <iframe src={l.map} title={l.location} />
        </section>
        <section>
          <h2>{l.send}</h2>
          <p>{l.note}</p>
        </section>
      </>
    </PageShell>
  );
}
