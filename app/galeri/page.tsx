import { PageShell } from "@/components/PageShell";
import { Gallery } from "@/components/Gallery";
import { Button } from "@/components/sections";
import { labels as l, wa } from "@/content/site";
export default function Page() {
  return (
    <PageShell id="galeri" description={l.galleryIntro}>
      <>
        <section>
          <h2>{l.gallery}</h2>
          <Gallery />
        </section>
        <section>
          <h2>{l.combo}</h2>
          <p>{l.comboText}</p>
        </section>
        <section>
          <h2>{l.project}</h2>
          <p>{l.note}</p>
          <Button title={l.chat} to={wa} />
        </section>
      </>
    </PageShell>
  );
}
