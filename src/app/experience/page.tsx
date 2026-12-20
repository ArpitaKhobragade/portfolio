import type { Metadata } from "next";
import Link from "next/link";
import { ConnectBand, Tags } from "@/components/Common";
import { Arrow, Icon } from "@/components/Icon";
import { JOBS, SKILLS } from "@/data/content";

export const metadata: Metadata = {
  title: "Experience & Skills",
  description: "AI Engineer Intern at SyNchRoniK and AI and Data Intern at NirogGyan, plus technical skills across Voice AI, RAG, ML, backend and tools.",
};

const GLANCE: Record<string, string> = {
  SyNchRoniK: "Built SynchronikAI end to end: a RAG-based ERP assistant with hybrid retrieval, a FastAPI backend and a PostgreSQL feedback loop.",
  NirogGyan: "Worked on clinical data: auditing the wellness-score algorithm, a data-standardisation pipeline, the LabScan analyzer and a knowledge base.",
};

// NirogGyan first, as on the previous version of the site.
const JOBS_SORTED = [...JOBS].sort((a, b) => Number(a.co !== "NirogGyan") - Number(b.co !== "NirogGyan"));
const anchor = (co: string) => co.toLowerCase();

export default function Experience() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <p className="eyebrow green rise">Credibility</p>
          <h1 className="display rise d1">
            Experience
            <br />
            &amp; <em>Skills</em>
          </h1>
          <p className="sub rise d2">Two AI internships in 2026, one in retrieval and one in clinical data, and the tools behind my projects.</p>
        </div>
      </section>

      <section className="xo-sec">
        <div className="wrap">
          <p className="eyebrow green reveal">At a glance</p>
          <span className="rule"></span>
          <div className="xo">
            {JOBS_SORTED.map((j) => (
              <a className="xo-card reveal" href={`#${anchor(j.co)}`} key={j.co}>
                <span className="xo-when">{j.when}</span>
                <b>{j.co}</b>
                <em>{j.role}</em>
                <p>{GLANCE[j.co]}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <div className="wrap" id="details">
        {JOBS_SORTED.map((j) => (
          <section className="job reveal" id={anchor(j.co)} key={j.co}>
            <div className="when">
              {j.when}
              <small>Completed</small>
            </div>
            <div>
              <h2>{j.role}</h2>
              <p className="co">{j.co}</p>
              <ul className="list">
                {j.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
              <span className="p-lab" style={{ marginTop: 0 }}>
                Technologies
              </span>
              <Tags items={j.tech} />
              <p style={{ marginTop: 22 }}>
                <Link className="arrow-link" href={j.link[0]}>
                  {j.link[1]} <Arrow />
                </Link>
              </p>
            </div>
          </section>
        ))}
      </div>

      <section className="band section" id="skills">
        <div className="wrap">
          <p className="eyebrow green reveal">Technical Skills</p>
          <span className="rule"></span>
          <div className="skills reveal">
            {SKILLS.map(([icon, title, items]) => (
              <div className="skill" key={title}>
                <h3>
                  <Icon name={icon} />
                  {title}
                </h3>
                <Tags items={items} />
              </div>
            ))}
          </div>
          <p className="skills-note">Grouped by what I have used in the projects and internships on this site. No ratings: the project case studies show the work.</p>
        </div>
      </section>

      <ConnectBand />
    </>
  );
}
