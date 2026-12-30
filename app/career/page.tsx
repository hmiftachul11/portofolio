import type { Metadata } from "next";
import { Icon } from "@/components/Icon";
import { Valley } from "@/components/Scenery";
import { Video } from "@/components/Video";
import { career } from "@/lib/content";

export const metadata: Metadata = { title: "Career", description: career.title };

export default function Career() {
  const { portfolio } = career;
  return (
    <>
      <section className="center-hero">
        <h1 className="display">{career.title}</h1>
        <p className="lead">{career.lead}</p>
      </section>
      <div className="companies">
        <ul>{career.companies.map((c) => <li key={c}><i />{c}</li>)}</ul>
        <ul aria-hidden="true">{career.companies.map((c) => <li key={c}><i />{c}</li>)}</ul>
      </div>
      <a className="corner-link" href={portfolio.href} target="_blank" rel="noopener noreferrer">
        <b><Icon name="github" /></b>
        <span><small>{portfolio.eyebrow}</small>{portfolio.label}</span>
        <Icon name="external" /><span className="sr-only">(opens in a new tab)</span>
      </a>
      <figure className="film">
        {career.youtubeId
          ? <Video id={career.youtubeId}><Valley label="Video cover: a mountain valley" /></Video>
          : <Valley label="Illustration of a mountain valley" />}
      </figure>
    </>
  );
}
