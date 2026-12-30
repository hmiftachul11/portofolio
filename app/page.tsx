import { Carousel, Fan } from "@/components/HomeCards";
import { Icon } from "@/components/Icon";
import { home, socials } from "@/lib/content";

export default function Home() {
  return (
    <>
      <section className="hero">
        <h1 className="display">{home.title}</h1>
        <p className="lead">{home.lead}</p>
        <ul className="socials" aria-label="Social profiles">
          {socials.map((s) => (
            <li key={s.id}>
              {s.href ? (
                <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}><Icon name={s.id} /></a>
              ) : (
                <span title={`${s.label}: coming soon`}><Icon name={s.id} /></span>
              )}
            </li>
          ))}
        </ul>
      </section>
      <Fan />
      <Carousel />
    </>
  );
}
