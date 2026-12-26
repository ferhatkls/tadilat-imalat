import { labels as l, nav, wa } from "@/content/site";
import { Button } from "@/components/sections";
import { Header, Logo } from "./Header";
export function PageShell({
  id,
  children,
  description,
  service,
}: {
  id: string;
  children: React.ReactNode;
  description?: string;
  service?: { name: string; pic: string };
}) {
  return (
    <>
      <Header id={id} />
      <main>
        {id && (
          <div className="intro">
            <div>
              <small>{service ? l.see : l.copyright}</small>
              <h1>{service?.name || nav[id]}</h1>
              <p>{description}</p>
              {service && <Button />}
            </div>
            {service && <img src={service.pic} alt={service.name} />}
          </div>
        )}
        {children}
      </main>
      <footer>
        <div className="row">
          <h2>{l.cta}</h2>
          {id === "iletisim" ? <Button title={l.chat} to={wa} /> : <Button />}
        </div>
        <div className="row">
          <Logo />
          {Object.entries(nav).map(([k, t]) => (
            <a key={k} href={"/" + k}>
              {t}
            </a>
          ))}
        </div>
        <p>{l.demo}</p>
      </footer>
    </>
  );
}
