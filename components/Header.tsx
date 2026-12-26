"use client";
import { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight, Phone, MessageCircle } from "lucide-react";
import { nav, brand, labels as l, tel, wa } from "../content/site";
export function Logo() {
  return (
    <a className="logo" href="/">
      <svg width="40" height="38" viewBox="0 0 40 38" fill="currentColor">
        <path d="M1 17 20 1l19 16v10L20 11 1 27Z" />
        <path d="M6 28 20 16l14 12v8H24V26h-8v10H6Z" fill="#16ab83" />
      </svg>
      {brand}
    </a>
  );
}
export function Header({ id }: { id: string }) {
  const [open, set] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver((entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("shown");
          observer.unobserve(e.target);
        }
      }),
    );
    document
      .querySelectorAll("section:not(.hero),article,figure,.trust > div")
      .forEach((el) => {
        observer.observe(el);
        el.classList.add("reveal");
      });
    return () => observer.disconnect();
  }, []);
  return (
    <>
      <header>
        <Logo />
        <nav className={open ? "open" : ""}>
          {Object.entries(nav)
            .slice(0, -1)
            .map(([k, v]) => (
              <a
                key={k}
                aria-current={id === k ? "page" : undefined}
                href={"/" + k}
              >
                {v}
              </a>
            ))}
          {open && <a href="/iletisim">{l.contact}</a>}
        </nav>
        <a className="btn dark" href="/iletisim">
          {l.contact}
          <ArrowUpRight />
        </a>
        <button
          className="menu"
          aria-label={open ? l.close : l.menu}
          aria-expanded={open}
          onClick={() => set(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </header>
      <aside>
        <a href={tel}>
          <Phone />
          {l.call}
        </a>
        <a href={wa}>
          <MessageCircle />
          {l.chat}
        </a>
      </aside>
    </>
  );
}
