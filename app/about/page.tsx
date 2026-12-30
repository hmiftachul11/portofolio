import type { Metadata } from "next";
import Image from "next/image";
import { Icon } from "@/components/Icon";
import { Valley } from "@/components/Scenery";
import { about, asset, site } from "@/lib/content";

export const metadata: Metadata = { title: "About", description: about.lead };

export default function About() {
  return (
    <>
      <section className="center-hero about-hero">
        <h1 className="display">{about.title[0]}<br />{about.title[1]}</h1>
        <p className="lead">{about.lead}</p>
        <p className="about-label">{about.interestsLabel}</p>
        <ul className="tags">{about.interests.map((t) => <li key={t}>{t}</li>)}</ul>
      </section>
      <a className="corner-link" href={`mailto:${site.email}`}>
        <b><Icon name="mail" /></b>
        <span><small>Connect</small>Drop me Email</span>
        <Icon name="send" />
      </a>
      <div className="portrait">
        <div>
          {about.photo
            ? <Image src={asset(about.photo)} alt={`Portrait of ${site.name}`} fill sizes="(max-width: 1024px) 216px, 12vw" />
            : <Valley person label="Illustrated portrait placeholder in front of mountains" />}
        </div>
        <p className="bubble">{about.greeting}</p>
      </div>
    </>
  );
}
