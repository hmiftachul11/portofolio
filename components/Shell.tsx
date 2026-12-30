"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  createContext, useCallback, useContext, useEffect, useRef, useState,
  type MouseEvent, type ReactNode,
} from "react";
import { cards, nav, site, type CardId } from "@/lib/content";
import { CardArt } from "./Card";
import { ContactDrawer } from "./ContactDrawer";
import { Icon } from "./Icon";
import { ResumePill } from "./ResumePill";

type Flood = { id: CardId; color: string; x: number; y: number; out: boolean };
const Transition = createContext<{ leaving: CardId | null; open: (id: CardId, e: MouseEvent<HTMLElement>) => void }>({
  leaving: null,
  open: () => {},
});
export const useCardTransition = () => useContext(Transition);

export function Shell({ children }: { children: ReactNode }) {
  const path = usePathname().replace(/(.)\/$/, "$1");
  const router = useRouter();
  const [flood, setFlood] = useState<Flood | null>(null);
  const [drawer, setDrawer] = useState(false);
  const [menu, setMenu] = useState(false);
  const menuRef = useRef<HTMLDialogElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  // The clicked card's colour floods the screen, the route changes underneath, then it clears.
  const open = useCallback(
    (id: CardId, e: MouseEvent<HTMLElement>) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      e.preventDefault();
      const r = e.currentTarget.getBoundingClientRect();
      const color = cards.find((c) => c.id === id)!.color;
      setFlood({ id, color, x: r.x + r.width / 2, y: Math.min(innerHeight, r.y + r.height / 2), out: false });
      timer.current = setTimeout(() => router.push(`/${id}`), 780);
    },
    [router],
  );

  useEffect(() => {
    setMenu(false);
    setFlood((f) => f && { ...f, out: true });
    const t = setTimeout(() => setFlood(null), 520);
    return () => {
      clearTimeout(t);
      clearTimeout(timer.current);
    };
  }, [path]);

  useEffect(() => {
    const d = menuRef.current;
    if (menu) d?.showModal();
    else d?.close();
  }, [menu]);

  const leaving = flood && !flood.out ? flood.id : null;

  return (
    <Transition.Provider value={{ leaving, open }}>
      <div className="viewport" data-drawer={drawer || undefined}>
        <div className="stage">
          <header className="header">
            <button type="button" className="menu-button" aria-label="Open menu" aria-haspopup="dialog" onClick={() => setMenu(true)}>
              <Icon name="menu" />
            </button>
            <Link href="/" className="logo" aria-label={`${site.name}, home`}>
              <Logo />
            </Link>
            {path !== "/" && (
              <nav className="nav" aria-label="Main">
                {nav.map((n) => {
                  const c = cards.find((x) => `/${x.id}` === n.href);
                  return (
                    <Link key={n.href} href={n.href} className="nav-link" aria-current={path === n.href ? "page" : undefined}>
                      {c && (
                        <span className="nav-card" aria-hidden="true">
                          <i />
                          <b style={{ background: c.color }}><CardArt id={c.id} /></b>
                        </span>
                      )}
                      {n.label}
                    </Link>
                  );
                })}
              </nav>
            )}
            <button type="button" className="collab" aria-haspopup="dialog" onClick={() => setDrawer(true)}>
              <span>Let’s Collab</span>
              <i><Icon name="arrow" /></i>
            </button>
          </header>
          <main id="main" key={path} className={`page page-${path.slice(1) || "home"}`}>{children}</main>
          <ResumePill />
        </div>
      </div>

      <dialog
        ref={menuRef}
        className="mobile-menu"
        aria-label="Menu"
        onClose={() => setMenu(false)}
        onClick={(e) => e.target === e.currentTarget && setMenu(false)}
      >
        <nav aria-label="Mobile">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} onClick={() => setMenu(false)} aria-current={path === n.href ? "page" : undefined}>
              {n.label}
            </Link>
          ))}
        </nav>
        <button type="button" className="round-close" aria-label="Close menu" onClick={() => setMenu(false)}>
          <Icon name="close" />
        </button>
      </dialog>

      <ContactDrawer open={drawer} onClose={() => setDrawer(false)} />

      {flood && (
        <div
          className="flood"
          data-out={flood.out || undefined}
          style={{ background: flood.color, "--fx": `${flood.x}px`, "--fy": `${flood.y}px` } as React.CSSProperties}
          aria-hidden="true"
        >
          <CardArt id={flood.id} />
        </div>
      )}
    </Transition.Provider>
  );
}

export function Logo() {
  return (
    <span className="wordmark">
      {site.name.toLowerCase()}
      <svg viewBox="0 0 120 12" preserveAspectRatio="none" aria-hidden="true">
        <path d="M2 9C30 2 78 2 118 6" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      </svg>
    </span>
  );
}
