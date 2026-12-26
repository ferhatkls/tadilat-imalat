import { PageShell } from "@/components/PageShell";
import { Steps, FAQ } from "@/components/sections";
import { Check } from "lucide-react";
import { notFound } from "next/navigation";
import { labels as l, services } from "@/content/site";
export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}
export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const s = services.find((item) => item.slug === slug);
  if (!s) notFound();
  return (
    <PageShell id="hizmetler" description={s.desc} service={s}>
      <>
        <section>
          <h2>{l.scope}</h2>
          {s.scope.map((a) => (
            <h3 key={a}>
              <Check /> {a}
            </h3>
          ))}
        </section>
        <Steps items={s.steps.map((t) => [t])} />
        <section>
          <h2>{l.faq}</h2>
          <FAQ items={s.faq} />
        </section>
      </>
    </PageShell>
  );
}
