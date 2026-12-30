import type { Metadata } from "next";
import { Icon } from "@/components/Icon";
import { publication } from "@/lib/content";

export const metadata: Metadata = { title: "Publication", description: publication.lead };

export default function Publication() {
  return (
    <>
      <section className="pub-hero">
        <h1 className="display display-64">{publication.title}</h1>
        <p className="lead">{publication.lead}</p>
      </section>
      <ul className="pubs">
        {publication.items.map((p) => (
          <li key={p.title}>
            <span className="pub-thumb" aria-hidden="true"><i /><b style={{ background: p.color }}>{p.tag}</b></span>
            <div>
              <p className="pub-venue">{p.venue}</p>
              <h2>{p.title}</h2>
              {p.href
                ? <a href={p.href} target="_blank" rel="noopener noreferrer"><span>Read</span><Icon name="external" /></a>
                : <span className="pub-soon">Coming soon</span>}
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
