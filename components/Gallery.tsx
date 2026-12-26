"use client";
import { useState } from "react";
import { labels as l, projects, highlights } from "@/content/site";
export function Gallery({ home = false }) {
  const [filter, set] = useState(l.all);
  return (
    <>
      {!home && (
        <div className="filters">
          {[l.all, ...new Set(projects.map((p) => p[0]))].map((k) => (
            <button
              className={k === filter ? "active" : ""}
              key={k}
              onClick={() => set(k)}
            >
              {k}
            </button>
          ))}
        </div>
      )}
      <div className="grid">
        {(home ? highlights : projects)
          .filter((p) => filter === l.all || p[0] === filter)
          .map(([cat, name, src]) => (
            <figure key={src}>
              <img src={src} alt={name} />
              <figcaption>
                {cat}
                <strong>{name}</strong>
              </figcaption>
            </figure>
          ))}
      </div>
    </>
  );
}
