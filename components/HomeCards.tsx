"use client";

import Link from "next/link";
import { useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import { cards, type CardId } from "@/lib/content";
import { Card } from "./Card";
import { useCardTransition } from "./Shell";

// Painted back to front: x/y of the card's corner on the 1600×900 stage, rotation, mirror.
const fan: { id: CardId | null; x: number; y: number; r: number; flip?: boolean }[] = [
  { id: null, x: 179, y: 682, r: -30.6, flip: true },
  { id: "career", x: 405, y: 608, r: -5 },
  { id: "education", x: 152, y: 657, r: -11.6 },
  { id: null, x: 1421, y: 682, r: 30.6 },
  { id: "about", x: 1177, y: 601, r: 15 },
  { id: "case-study", x: 918, y: 577, r: 8.3 },
  { id: "publication", x: 661, y: 580, r: 1.7 },
];
const label = (id: CardId) => {
  const c = cards.find((x) => x.id === id)!;
  return `${c.title}, ${c.no}`;
};

export function Fan() {
  const { leaving, open } = useCardTransition();
  return (
    <div className="fan" data-leaving={leaving ?? undefined}>
      {fan.map(({ id, x, y, r, flip }, i) => {
        const style = { "--x": x, "--y": y, "--r": `${r}deg`, "--sx": flip ? -1 : 1, "--d": `${200 + i * 42}ms` } as CSSProperties;
        return id ? (
          <Link key={i} href={`/${id}`} className="fan-slot" style={style} aria-label={label(id)}
            data-active={leaving === id || undefined} onClick={(e) => open(id, e)}><Card id={id} /></Link>
        ) : (
          <span key={i} className="fan-slot" style={style} aria-hidden="true"><Card id={null} /></span>
        );
      })}
    </div>
  );
}

export function Carousel() {
  const { leaving, open } = useCardTransition();
  const [at, setAt] = useState(1);
  const [drag, setDrag] = useState(0);
  const start = useRef<number | null>(null);
  const moved = useRef(false);
  const slots: (CardId | null)[] = [null, ...cards.map((c) => c.id), null];
  const clamp = (n: number) => Math.max(0, Math.min(cards.length - 1, n));

  const down = (e: PointerEvent) => { start.current = e.clientX; moved.current = false; };
  const move = (e: PointerEvent) => {
    if (start.current === null) return;
    const dx = e.clientX - start.current;
    if (Math.abs(dx) > 6) moved.current = true;
    if (moved.current) setDrag(-dx / 184);
  };
  const up = () => {
    if (start.current === null) return;
    start.current = null;
    setAt((a) => clamp(Math.abs(drag) > 0.15 ? a + Math.sign(drag) * Math.max(1, Math.round(Math.abs(drag))) : a));
    setDrag(0);
  };
  const key = (e: KeyboardEvent) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (step) { e.preventDefault(); setAt((a) => clamp(a + step)); }
  };

  return (
    <section className="carousel" aria-roledescription="carousel" aria-label="Pages" data-dragging={drag !== 0 || undefined}
      data-leaving={leaving ?? undefined} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onPointerLeave={up} onKeyDown={key}>
      <p className="sr-only">Swipe or use the left and right arrow keys to browse the pages.</p>
      {slots.map((id, i) => {
        const d = i - 1 - at - drag;
        const style = {
          transform: `translate(${(d * 184.5).toFixed(2)}px, ${(d * d * 40.6).toFixed(2)}px) rotate(${(d * 20.5).toFixed(3)}deg)`,
          zIndex: 50 - Math.round(Math.abs(d) * 10),
          "--d": `${200 + i * 50}ms`,
        } as CSSProperties;
        return id ? (
          <Link key={i} href={`/${id}`} className="carousel-slot" style={style} draggable={false} aria-label={label(id)}
            data-active={leaving === id || undefined} onFocus={() => start.current === null && setAt(i - 1)}
            onClick={(e) => (moved.current ? e.preventDefault() : open(id, e))}><Card id={id} /></Link>
        ) : (
          <span key={i} className="carousel-slot" style={style} aria-hidden="true"><Card id={null} /></span>
        );
      })}
    </section>
  );
}
