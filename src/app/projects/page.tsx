import type { Metadata } from "next";
import { AccessBox, ProjectLinks, Tags } from "@/components/Common";
import { Arrow } from "@/components/Icon";
import { CAULI, PROJECTS } from "@/data/content";
import { h } from "@/lib/html";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Five featured AI projects: Talkzy, Pooja, Penny, SynchronikAI and LabScan, plus CauliCare. Voice AI, RAG, offline software and explainable analysis.",
};

const NOTES: Record<string, string> = {
  talkzy: "Pronunciation is not scored. Camera analysis is an experimental, on-device extra and is not presented as a measure of communication ability.",
  pooja: "A browser and command-line voice agent, not a telephony integration.",
  penny: "Natural-language parsing is rule-based NLP, not an LLM. Data stays on the phone.",
};

export default function Projects() {
  return (
    <>
      <section className="page-hero full">
        <div className="wrap ph-split">
          <div className="ph-text">
            <p className="eyebrow green rise">Selected work</p>
            <h1 className="display rise d1">Projects</h1>
            <p className="sub rise d2">
              Five featured systems, each built end to end. Every project has a case study covering the problem, the architecture, the engineering challenges and the limits.
            </p>
            <a className="scroll-cue rise d3" href="#talkzy">
              Scroll to explore <i aria-hidden="true">&darr;</i>
            </a>
          </div>
          <div className="fan reveal" role="list" aria-label="The five featured projects. Select one to jump to it.">
            {PROJECTS.map((q, n) => (
              <a key={q.slug} className="fcard" role="listitem" href={`#${q.slug}`} style={{ "--i": n } as React.CSSProperties}>
                <span className="fimg">
                  <img src={`/img/${q.thumb}`} alt="" loading="eager" />
                </span>
                <span className="fcap">
                  <i>{q.num}</i>
                  <b>{q.name}</b>
                  <em>{q.mini_sub}</em>
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <div className="wrap">
        {PROJECTS.map((p) => {
          const note = p.card_note ?? NOTES[p.slug];
          return (
            <article className="project reveal" id={p.slug} key={p.slug}>
              <div className="p-media">
                <div className={`p-shot${p.cover_tall ? " tall" : ""}`}>
                  <img src={`/img/${p.cover}`} alt={`${p.name} preview`} loading="lazy" decoding="async" />
                </div>
              </div>
              <div className="p-body">
                <span className="p-num">{p.num}</span>
                <h2>{p.name}</h2>
                <p className="p-kind" {...h(p.kind)} />
                <p>{p.desc}</p>
                <span className="p-lab">Problem it solves</span>
                <p style={{ margin: 0, fontSize: 15.5 }}>{p.problem}</p>
                <span className="p-lab">Main features</span>
                <ul className="feat">
                  {p.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
                <span className="p-lab">Technologies</span>
                <Tags items={p.tech} />
                <ProjectLinks p={p} />
                {p.access && <AccessBox />}
                {note && <p className="note">{note}</p>}
              </div>
            </article>
          );
        })}
      </div>

      <section className="band section" id="additional">
        <div className="wrap">
          <p className="eyebrow green reveal">Additional Projects</p>
          <span className="rule"></span>
          <div className="addl reveal" id="caulicare">
            <div>
              <img src={`/img/${CAULI.img}`} alt="CauliCare analysis result screenshot" loading="lazy" decoding="async" />
            </div>
            <div>
              <p className="eyebrow">Computer vision</p>
              <h3>{CAULI.name}</h3>
              <p>{CAULI.desc}</p>
              <Tags items={CAULI.tech} />
              <p className="muted" style={{ fontSize: 13.5, marginTop: 16 }}>
                {CAULI.caveats}
              </p>
              <div className="p-links">
                <a className="btn solid" href={CAULI.live} target="_blank" rel="noopener">
                  Live Demo <Arrow />
                </a>
                <a className="btn" href={CAULI.gh} target="_blank" rel="noopener">
                  GitHub <Arrow />
                </a>
              </div>
              <p className="muted" style={{ fontSize: 12.5, marginTop: 14 }}>
                The demo runs on free hosting and can take about a minute to wake.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

