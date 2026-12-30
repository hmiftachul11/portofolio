"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { site } from "@/lib/content";
import { Icon } from "./Icon";

export function ContactDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [valid, setValid] = useState(false);
  useEffect(() => {
    if (open) ref.current?.showModal();
    else ref.current?.close();
  }, [open]);

  // No backend: the form opens the visitor's email app with the message filled in.
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const body = `${d.get("message")}\n\n${d.get("name")}\n${d.get("email")}${d.get("source") ? `\nFound you via: ${d.get("source")}` : ""}`;
    location.href = `mailto:${site.email}?subject=${encodeURIComponent(`Hello from ${d.get("name")}`)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <dialog ref={ref} className="drawer" aria-label="Contact" onClose={onClose} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="drawer-in">
        <button type="button" className="round-close" aria-label="Close" onClick={onClose}><Icon name="close" /></button>
        <p className="drawer-eyebrow">Email me</p>
        <a className="drawer-email" href={`mailto:${site.email}`}>{site.email}</a>
        <p className="drawer-or">or</p>
        <form onSubmit={submit} onInput={(e) => setValid(e.currentTarget.checkValidity())}>
          <input name="name" placeholder="Name" aria-label="Name" autoComplete="name" required />
          <input name="email" type="email" placeholder="Email" aria-label="Email" autoComplete="email" required />
          <textarea name="message" placeholder="Message" aria-label="Message" required />
          <input name="source" placeholder="How did you find me?" aria-label="How did you find me?" />
          <p className="drawer-note">Thanks for stopping by.</p>
          <button className="drawer-send" disabled={!valid}>Let’s Talk</button>
        </form>
      </div>
    </dialog>
  );
}
