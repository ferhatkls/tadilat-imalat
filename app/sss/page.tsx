import { PageShell } from "@/components/PageShell";
import { FAQ } from "@/components/sections";
import { labels as l, questions } from "@/content/site";
export default function Page() {
  return (
    <PageShell id="sss" description={l.faqIntro}>
      {questions.map(([t, ...items]) => (
        <section className="pair" key={t}>
          <h2>{t}</h2>
          <div>
            <FAQ items={items} />
          </div>
        </section>
      ))}
    </PageShell>
  );
}
