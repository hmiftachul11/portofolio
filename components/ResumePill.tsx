"use client";

import { useEffect, useState } from "react";
import { asset, site } from "@/lib/content";
import { Icon } from "./Icon";

type Mode = "idle" | "download" | "copy" | "copied" | "failed";

export function ResumePill() {
  const [mode, setMode] = useState<Mode>("idle");
  useEffect(() => {
    if (mode !== "copied" && mode !== "failed") return;
    const t = setTimeout(() => setMode("idle"), 1800);
    return () => clearTimeout(t);
  }, [mode]);

  const labels: Record<Mode, string> = {
    idle: "Hey! Take the resume with you",
    download: site.resume ? "Click to download my resume" : "Resume is coming soon",
    copy: "Please take my email with you",
    copied: "Email copied!",
    failed: site.email,
  };
  const hover = (m: Mode) => ({
    onPointerEnter: () => setMode(m), onPointerLeave: () => setMode((c) => (c === m ? "idle" : c)),
    onFocus: () => setMode(m), onBlur: () => setMode((c) => (c === m ? "idle" : c)),
  });
  const copy = () =>
    Promise.resolve()
      .then(() => navigator.clipboard.writeText(site.email))
      .then(() => setMode("copied"), () => setMode("failed"));

  return (
    <div className="pill">
      <span className="avatar" aria-hidden="true">{site.name[0]}</span>
      <span className="pill-labels" aria-live="polite">
        <span key={mode}>{labels[mode]}</span>
      </span>
      {site.resume ? (
        <a className="pill-btn" href={asset(site.resume)} download aria-label="Download resume" {...hover("download")}><Icon name="download" /></a>
      ) : (
        <button type="button" className="pill-btn" aria-label="Resume is coming soon" onClick={() => setMode("download")} {...hover("download")}><Icon name="download" /></button>
      )}
      <i className="pill-line" />
      <button type="button" className="pill-btn" aria-label="Copy email address" onClick={copy} {...hover("copy")}><Icon name="copy" /></button>
    </div>
  );
}
