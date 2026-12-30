"use client";

import { useState, type ReactNode } from "react";

/** Loads the YouTube player only after a click. */
export function Video({ id, children }: { id: string; children: ReactNode }) {
  const [on, setOn] = useState(false);
  if (on)
    return <iframe title="Video" src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`} allow="autoplay; encrypted-media; fullscreen" />;
  return (
    <button type="button" className="film-play" aria-label="Play video" onClick={() => setOn(true)}>
      {children}
      <svg viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M7 4.5v15l12.5-7.5z" /></svg>
    </button>
  );
}
