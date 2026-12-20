import type { Metadata } from "next";
import { Fragment } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AccessBox, ProjectLinks, Tags } from "@/components/Common";
import { Arrow, ArrowLeft, Icon } from "@/components/Icon";
import { PROJECTS } from "@/data/content";
import { h } from "@/lib/html";
import type { Project } from "@/data/types";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const p = PROJECTS.find((x) => x.slug === slug);
  if (!p) return {};
  return { title: `${p.name} case study`, description: `${p.name}: ${p.desc}` };
}

const labelStyle = { fontSize: 13, letterSpacing: ".2em", textTransform: "uppercase" as const };

const List = ({ items, raw = true }: { items: string[]; raw?: boolean }) => (
  <ul className="list">
    {items.map((x) => (raw ? <li key={x} {...h(x)} /> : <li key={x}>{x}</li>))}
  </ul>
);

function EvalTable({ p }: { p: Project }) {
  if (!p.eval_rows) return null;
  const last = p.eval_rows.length - 1;
  return (
    <>
      <h3 style={{ ...labelStyle, margin: "34px 0 12px" }}>{p.eval_title}</h3>
      <div className="tablewrap">
        <table className="table">
          <thead>
            <tr>
              <th>Configuration</th>
              <th>Recall@5</th>
              <th>MRR</th>
              <th>Context precision</th>
              <th>Gate accuracy</th>
            </tr>
          </thead>
          <tbody>
            {p.eval_rows.map((row, j) => (
              <tr key={row[0]}>
                {row.map((cell, k) => (
                  <td key={k}>{j === last ? <b>{cell}</b> : cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="muted" style={{ fontSize: 13.5, maxWidth: 820, marginTop: 14 }}>
        {p.eval_note}
      </p>
    </>
  );
}

export default async function CaseStudy({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const i = PROJECTS.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = PROJECTS[i];
  const prev = PROJECTS[(i - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(i + 1) % PROJECTS.length];

  const hasDemoSection = Boolean(p.gallery || p.demo);
  const lead = p.demo_note ? <ProjectLinks p={p} detail={false} /> : null;
  const tail = p.demo_note ? null : <ProjectLinks p={p} detail={false} />;

  const rows: Array<[string, React.ReactNode]> = [
    ["Overview", p.overview.map((x) => <p key={x} {...h(x)} />)],
    ["Problem", <p key="p" {...h(p.problem_full)} />],
    ["Solution and my contribution", p.solution.map((x) => <p key={x} {...h(x)} />)],
    ["Key features", <List key="f" items={p.features_full} />],
    [
      "Technical architecture",
      <Fragment key="a">
        <ol className="flow">
          {p.arch_flow.map(([a, b]) => (
            <li key={a}>
              {a}
              <small>{b}</small>
            </li>
          ))}
        </ol>
        {p.arch_text.map((x) => (
          <p key={x} {...h(x)} />
        ))}
      </Fragment>,
    ],
    ["Technologies", <Tags key="t" items={p.tech} />],
    ["Engineering challenges", <List key="c" items={p.challenges} />],
    [
      "Testing and evaluation",
      <Fragment key="e">
        <p {...h(p.testing)} />
        <EvalTable p={p} />
      </Fragment>,
    ],
    ["What it is, and is not", <p key="n" className="note" style={{ marginTop: 0, maxWidth: 760 }} {...h(p.framing)} />],
    ["Limitations", <List key="l" items={p.limitations} raw={false} />],
  ];

  return (
    <>
      <section className="cs-hero">
        <div className="wrap">
          <p className="crumb">
            <Link href="/projects">Projects</Link>
            <span>/</span>
            <span>{p.num} of 05</span>
          </p>
          <h1 className="display rise">{p.name}</h1>
          <p className="cs-kind rise d1" {...h(p.kind)} />
          <p className="cs-lede rise d2">{p.lede}</p>
          <div className="cs-meta rise d3">
            {p.meta.map(([k, v]) => (
              <div key={k}>
                <b>{k}</b>
                <span>{v}</span>
              </div>
            ))}
          </div>
          <div className={`cs-cover${p.cover_tall ? " tall" : ""}`}>
            <img src={`/img/${p.cover}`} alt={`${p.name} preview`} />
          </div>
        </div>
      </section>

      <div className="wrap">
        {rows.map(([heading, body]) => (
          <section className="row2 reveal" key={heading}>
            <h2>{heading}</h2>
            <div className="prose">{body}</div>
          </section>
        ))}

        <section className="row2 reveal">
          <h2>{hasDemoSection ? "Screenshots and demo" : "Demo"}</h2>
          <div>
            {lead}
            {p.demo && (
              <>
                <a className="video-link" style={{ marginTop: 28 }} href={p.demo} target="_blank" rel="noopener" aria-label="Watch the Penny demo video">
                  <img src="/img/penny-dark-home.webp" alt="Penny demo video poster" loading="lazy" decoding="async" />
                  <span className="play">
                    <span>
                      <Icon name="play" />
                    </span>
                  </span>
                </a>
                <p className="muted" style={{ fontSize: 13, marginTop: 10 }}>
                  Demo video: a walkthrough of the app as a new user, hosted on Google Drive.
                </p>
              </>
            )}
            {p.gallery && (
              <div style={{ marginTop: 28 }}>
                <div className={p.phones_gallery ? "gallery phones" : "gallery"}>
                  {p.gallery.map(([src, caption]) => (
                    <figure key={src} className={src.endsWith(".svg") ? "svg" : undefined}>
                      <a href={`/img/${src}`} target="_blank" rel="noopener">
                        <div className="g-img">
                          <img src={`/img/${src}`} alt={caption} loading="lazy" decoding="async" />
                        </div>
                      </a>
                      <figcaption>{caption}</figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            )}
            {p.demo_note && (
              <>
                <AccessBox />
                <h3 style={{ ...labelStyle, margin: "30px 0 12px" }}>Try this in the live demo</h3>
                <ol className="list" style={{ counterReset: "s" }}>
                  <li>
                    Start the call. Pooja greets you and asks if it is a good time. Say <b>&quot;Haan ji, bataiye.&quot;</b>
                  </li>
                  <li>
                    Ask <b>&quot;Aapka app kaise kaam karta hai?&quot;</b> She should answer the question rather than repeat the pitch.
                  </li>
                  <li>
                    Say <b>&quot;Mera PG already full hai.&quot;</b> She should ask permission before explaining the Vacant-Bed Request Form.
                  </li>
                  <li>Interrupt her in the middle of a long sentence. She should stop and continue sensibly.</li>
                  <li>
                    Ask <b>&quot;Aap repeat kar sakte ho?&quot;</b> She repeats her last line exactly.
                  </li>
                  <li>
                    Say <b>&quot;Haan, interested hoon.&quot;</b> She thanks you, closes in a few short sentences and ends the call herself.
                  </li>
                </ol>
                <p className="muted" style={{ fontSize: 13.5, marginTop: 12 }}>
                  Use headphones if you can, and allow microphone access in the browser. Use Chrome or Edge.
                </p>
              </>
            )}
            {p.access && !p.demo_note && <AccessBox />}
            {tail}
          </div>
        </section>
      </div>

      <div className="wrap">
        <nav className="next" aria-label="More projects">
          <Link href={`/projects/${prev.slug}`}>
            <small>
              <ArrowLeft /> Previous
            </small>
            <span className="t">{prev.name}</span>
          </Link>
          <Link href={`/projects/${next.slug}`}>
            <small>
              Next <Arrow />
            </small>
            <span className="t">{next.name}</span>
          </Link>
        </nav>
      </div>
    </>
  );
}
