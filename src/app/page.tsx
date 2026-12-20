import { Fragment } from "react";
import Link from "next/link";
import { Arrow, Icon } from "@/components/Icon";
import { ConnectBand, Portrait, Tags } from "@/components/Common";
import { FOCUS, FOCUS_TAGS, GITHUB, HEADLINE, INTRO, LINKEDIN, PROJECTS } from "@/data/content";
import { h } from "@/lib/html";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-photo rise d1">
            <div className="ph-wrap">
              <Portrait />
            </div>
          </div>
          <div className="hero-copy">
            <h1 className="display rise">
              <span>Arpita</span>
              <span>
                <em>Khobragade</em>
              </span>
            </h1>
            <p className="role rise d1">{HEADLINE}</p>
            <p className="lede reveal">{INTRO}</p>
            <Tags items={FOCUS_TAGS} label="Professional focus" className="tags reveal" />
            <div className="hero-actions reveal">
              <Link className="btn solid" href="/projects">
                View Projects <Arrow />
              </Link>
              <Link className="btn" href="/contact">
                Get in Touch <Arrow />
              </Link>
            </div>
            <div className="hero-links reveal">
              <a className="icon-link" href={GITHUB} target="_blank" rel="noopener">
                <Icon name="github" /> GitHub
              </a>
              <a className="icon-link" href={LINKEDIN} target="_blank" rel="noopener">
                <Icon name="linkedin" /> LinkedIn
              </a>
            </div>
          </div>
        </div>
        <div className="wrap">
          <dl className="facts reveal">
            <div>
              <dt>Education</dt>
              <dd>
                B.Tech, Data Science
                <br />
                IIT Mandi
              </dd>
            </div>
            <div>
              <dt>Focus</dt>
              <dd>
                Voice AI
                <br />
                Retrieval &amp; RAG
              </dd>
            </div>
            <div>
              <dt>Experience</dt>
              <dd>
                2 AI internships
                <br />
                completed in 2026
              </dd>
            </div>
            <div>
              <dt>Work</dt>
              <dd>
                5 end-to-end
                <br />
                projects shipped
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="track">
          {Array.from({ length: 4 }, () => FOCUS_TAGS)
            .flat()
            .map((t, i) => (
              <Fragment key={i}>
                <span {...h(t)} />
                <i></i>
              </Fragment>
            ))}
        </div>
      </div>

      <section className="band section tight" aria-labelledby="sel-h">
        <div className="wrap sel">
          <div className="sel-intro reveal">
            <div>
              <p className="eyebrow green">Featured work</p>
              <h2 className="display sect-h" id="sel-h">
                Selected <em>Projects</em>
              </h2>
            </div>
            <div>
              <p>Five end-to-end systems in voice AI, retrieval, offline software and explainable analysis.</p>
              <Link className="arrow-link" href="/projects">
                View all projects <Arrow />
              </Link>
            </div>
          </div>
          <div className="sel-grid">
            {PROJECTS.map((p) => (
              <Link key={p.slug} className="pcard reveal" href={`/projects/${p.slug}`}>
                <span className="pc-top">
                  <i>{p.num}</i>
                  <em>{p.mini_sub}</em>
                </span>
                <span className="pc-shot">
                  <img src={`/img/${p.thumb}`} alt={`${p.name} preview`} loading="lazy" />
                </span>
                <span className="pc-body">
                  <b className="pc-name">{p.name}</b>
                  <ul className="pc-tech">
                    {p.tech.slice(0, 3).map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                  <span className="pc-go" aria-hidden="true">
                    <Arrow />
                  </span>
                </span>
              </Link>
            ))}
            <Link className="pcard pc-all reveal" href="/projects">
              <span className="pc-all-t">
                All five
                <br />
                <em>case studies</em>
              </span>
              <span className="pc-go" aria-hidden="true">
                <Arrow />
              </span>
            </Link>
          </div>
        </div>
      </section>

      <section className="section tight">
        <div className="wrap fi">
          <div className="fi-left reveal">
            <h2 className="eyebrow">Focus &amp; Toolkit</h2>
            <span className="rule"></span>
            <ul className="focus-list">
              {FOCUS.map(([icon, title, sub]) => (
                <li key={title}>
                  <span className="ico">
                    <Icon name={icon} cls="ico" />
                  </span>
                  <span>
                    <b {...h(title)} />
                    <small>{sub}</small>
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="fi-right reveal">
            <h2 className="eyebrow">Impact &amp; Experience</h2>
            <span className="rule"></span>
            <div className="stats">
              <div className="stat">
                <span className="n">252</span>
                <span className="l">Lab parameters covered by LabScan&apos;s deterministic rules</span>
              </div>
              <div className="stat">
                <span className="n">5</span>
                <span className="l">End-to-end projects shipped</span>
              </div>
              <div className="stat">
                <span className="n">2</span>
                <span className="l">AI internships completed in 2026</span>
              </div>
            </div>
            <div className="quote">
              <Icon name="quote" />
              <div>
                <p>The model assists. The code stays accountable. I design AI systems so their behavior can be explained, verified and measured.</p>
                <cite>How I build AI systems</cite>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ConnectBand />
    </>
  );
}
