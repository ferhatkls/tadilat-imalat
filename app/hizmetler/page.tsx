import { PageShell } from "@/components/PageShell";
import { Button } from "@/components/sections";
import { labels as l, services } from "@/content/site";
export default function Page() {
  return (
    <PageShell id="hizmetler" description={l.serviceIntro}>
      <>
        <section>
          <h2>{l.before}</h2>
          <p>{l.guide}</p>
        </section>
        {services.map((item, i) => (
          <section className="split" key={item.slug}>
            <figure>
              <img src={item.listPic} alt={item.name} />
            </figure>
            <div>
              <b>0{i + 1}</b>
              <h2>{item.name}</h2>
              <p>{item.scope.join(" · ")}</p>
              <Button title={l.more} to={"/hizmetler/" + item.slug} />{" "}
              <a href="/iletisim">{l.quote} ↗</a>
            </div>
          </section>
        ))}
      </>
    </PageShell>
  );
}
