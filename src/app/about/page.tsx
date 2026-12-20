import type { Metadata } from "next";
import { ConnectBand, Portrait } from "@/components/Common";
import { ACHIEVEMENTS, BIO, GOALS, INTERESTS, JOURNEY, PRINCIPLES } from "@/data/content";
import { h } from "@/lib/html";

export const metadata: Metadata = {
  title: "About",
  description: "Background, education, AI journey and approach of Arpita Khobragade, AI Engineer and IIT Mandi student.",
};

export default function About() {
  return (
    <>
      <section className="page-hero with-photo">
        <div className="wrap">
          <div className="ph-copy">
            <p className="eyebrow green rise">About</p>
            <h1 className="display rise d1">
              About
              <br />
              <em>Me</em>
            </h1>
            <p className="sub rise d2">Data science foundations, applied AI practice, and a habit of building systems that can be checked.</p>
          </div>
          <div className="ph-photo rise d2">
            <Portrait />
          </div>
        </div>
      </section>
      <div className="wrap">
        <section className="row2 reveal">
          <h2>Biography</h2>
          <div className="prose">
            <p className="big">{BIO}</p>
          </div>
        </section>
        <section className="row2 reveal">
          <h2>Education</h2>
          <div className="edu">
            <span className="yr">2023 – 2027</span>
            <h3>B.Tech in Data Science and Engineering</h3>
            <p>Indian Institute of Technology (IIT) Mandi</p>
            <p className="cw">
              <b>Coursework:</b> Machine Learning, Deep Learning, Artificial Intelligence, Algorithms, Database Systems, Data Visualization
            </p>
          </div>
        </section>
        <section className="row2 reveal">
          <h2>My AI Journey</h2>
          <div className="prose">
            <p>{JOURNEY}</p>
          </div>
        </section>
        <section className="row2 reveal">
          <h2>Technical Interests</h2>
          <ul className="chips">
            {INTERESTS.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
        </section>
      </div>
      <section className="band section" aria-labelledby="ra-h">
        <div className="wrap">
          <p className="eyebrow green reveal">A distinctive approach</p>
          <h2 className="display reveal sect-h big" id="ra-h">
            How I Think About
            <br />
            <em>Reliable AI</em>
          </h2>
          <div className="principles reveal">
            {PRINCIPLES.map(([title, text, examples], i) => (
              <div className="principle" key={title}>
                <span className="n">{i + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
                <ul>
                  {examples.map(([a, b]) => (
                    <li key={a}>
                      <b>{a}</b> {b}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
      <div className="wrap">
        <section className="row2 reveal">
          <h2>Career Goals</h2>
          <p className="goal" {...h(GOALS)} />
        </section>
        <section className="row2 reveal">
          <h2>Achievements</h2>
          <ul className="ach">
            {ACHIEVEMENTS.map(([y, t, d]) => (
              <li key={t}>
                <span className="y">{y}</span>
                <span>
                  <b>{t}</b>
                  <span>{d}</span>
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>
      <ConnectBand />
    </>
  );
}
