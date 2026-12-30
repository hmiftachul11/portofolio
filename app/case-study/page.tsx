import type { Metadata } from "next";
import type { ReactNode } from "react";
import { HorizontalScroll } from "@/components/HorizontalScroll";
import { CodeMock, ConfirmMock, Dashboard, FormMock, PhonesMock, PromoMock, StepsMock, UsersMock } from "@/components/Mockups";
import { caseStudy } from "@/lib/content";

export const metadata: Metadata = { title: "Case Study", description: caseStudy.lead };

function Shot({ w, h, tone, children }: { w: number; h: number; tone?: string; children: ReactNode }) {
  return <figure className={`shot ${tone ?? ""}`} style={{ "--w": w, "--h": h } as React.CSSProperties}>{children}</figure>;
}
function Chapter({ n }: { n: number }) {
  const c = caseStudy.chapters[n];
  return (
    <section className="chapter">
      <h2>{c.title}</h2>
      <p>{c.label}</p>
      {c.tags.length > 0 && <ul className="tags">{c.tags.map((t) => <li key={t}>{t}</li>)}</ul>}
    </section>
  );
}

export default function CaseStudy() {
  return (
    <HorizontalScroll label="Case study">
      <section className="case-intro">
        <p className="case-eyebrow">{caseStudy.eyebrow}</p>
        <h1>{caseStudy.title}</h1>
        <p className="case-lead">{caseStudy.lead}</p>
        <ul className="tags">{caseStudy.tags.map((t) => <li key={t}>{t}</li>)}</ul>
      </section>
      <Shot w={816} h={557}><Dashboard /></Shot>
      <div className="shot-stack">
        <Shot w={427} h={269} tone="sky"><FormMock /></Shot>
        <Shot w={427} h={269} tone="lilac"><ConfirmMock /></Shot>
      </div>
      <Shot w={605} h={557}><UsersMock /></Shot>
      <Chapter n={0} />
      <div className="shot-stack">
        <Shot w={273} h={269} tone="sky"><StepsMock /></Shot>
        <Shot w={273} h={269} tone="lilac"><CodeMock /></Shot>
      </div>
      <Shot w={1141} h={557} tone="grey"><PromoMock /></Shot>
      <Chapter n={1} />
      <Shot w={941} h={557}><PhonesMock /></Shot>
      <Chapter n={2} />
      <section className="case-next"><p>{caseStudy.next}</p><h2>Coming Soon</h2></section>
    </HorizontalScroll>
  );
}
