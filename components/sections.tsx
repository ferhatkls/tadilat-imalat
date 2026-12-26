import { labels as l, process as stages } from "@/content/site";
import { ArrowUpRight, Plus } from "lucide-react";
export function Button({
  to = "/iletisim",
  title = l.contact,
}: {
  to?: string;
  title?: string;
}) {
  return (
    <a className="btn" href={to}>
      {title}
      <ArrowUpRight />
    </a>
  );
}
export function FAQ({ items }: { items: string[][] }) {
  return items.map(([q, a]) => (
    <details key={q}>
      <summary>
        {q}
        <Plus />
      </summary>
      <p>{a}</p>
    </details>
  ));
}
export function Steps({ items = stages }: { items?: string[][] }) {
  return (
    <section>
      <h2>{l.steps}</h2>
      <div className="grid">
        {items.map(([title, text], i) => (
          <article key={title}>
            <b>0{i + 1}</b>
            <h3>{title}</h3>
            {text && <p>{text}</p>}
          </article>
        ))}
      </div>
    </section>
  );
}
