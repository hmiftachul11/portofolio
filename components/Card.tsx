import type { ReactNode } from "react";
import { cards, site, type CardId } from "@/lib/content";

const N = 8;
/** Which dots of the 8×8 matrix are drawn, and how strongly (0–1). */
const dots: Record<CardId, (x: number, y: number) => number> = {
  // a staircase
  education: (x, y) => (y >= N - 1 - x && y < N - 1 - x + 4 ? 0.35 + x / 11 : 0),
  // a rising chevron
  career: (x, y) => {
    const top = Math.abs(x - 3.5) + 0.5;
    return y >= top && y < top + 3 ? 1 - (y - top) * 0.3 : 0;
  },
  // lines of text
  publication: (x, y) => (y % 2 === 0 && x >= 4 ? (y === 6 && x > 5 ? 0 : 1 - y * 0.1) : 0),
  // two opposite tiles
  "case-study": (x, y) => (x < 4 !== y < 4 ? 0.45 + ((x + y) % 4) * 0.18 : 0),
  // an orbit
  about: (x, y) => {
    const r = Math.hypot(x - 3.5, y - 3.5);
    return r > 2.7 && r < 4.4 ? 0.4 + (x + 7 - y) / 24 : 0;
  },
};
const shapes: Record<CardId, ReactNode> = {
  education: <path d="M4 4h92v46H50v46H4z" />,
  career: <path d="M4 112h70v84H4zM126 112h70v84h-70z" />,
  publication: <path d="M8 4h76v192H8z" />,
  "case-study": <><rect x="4" y="4" width="90" height="90" rx="6" /><circle cx="150" cy="150" r="45" /></>,
  about: <circle cx="100" cy="100" r="46" />,
};

export function CardArt({ id }: { id: CardId }) {
  const out: ReactNode[] = [];
  for (let y = 0; y < N; y++)
    for (let x = 0; x < N; x++) {
      const o = dots[id](x, y);
      if (o > 0)
        out.push(<circle key={`${x}-${y}`} cx={12.5 + x * 25} cy={12.5 + y * 25} r="9.5" opacity={+Math.min(1, o).toFixed(2)} />);
    }
  return (
    <svg viewBox="0 0 200 200" className="card-art" fill="#fff" aria-hidden="true">
      <g opacity=".3">{shapes[id]}</g>
      {out}
    </svg>
  );
}

export function Card({ id }: { id: CardId | null }) {
  const c = cards.find((x) => x.id === id);
  if (!c) return <span className="card card-dummy" />;
  return (
    <span className="card" style={{ background: c.color }}>
      <span className="card-title">{c.title}</span>
      <span className="card-no">{c.no}</span>
      <CardArt id={c.id} />
      <span className="card-foot">{site.handle}-{c.no}</span>
    </span>
  );
}
