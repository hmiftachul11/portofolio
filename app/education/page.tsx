import type { Metadata } from "next";
import { Campus } from "@/components/Scenery";
import { education } from "@/lib/content";

export const metadata: Metadata = { title: "Education", description: education.lead };

export default function Education() {
  return (
    <>
      <section className="edu-hero">
        <h1 className="display">{education.title[0]}<br />{education.title[1]}</h1>
        <p className="lead">{education.lead}</p>
      </section>
      <ol className="timeline">
        {education.timeline.map((t, i) => (
          <li key={i} tabIndex={0}>
            <span className="tl-year">{t.year}</span>
            <span className="tl-level">{t.level}</span>
            <span className="tl-field">{t.field}</span>
          </li>
        ))}
      </ol>
      <Campus />
    </>
  );
}
