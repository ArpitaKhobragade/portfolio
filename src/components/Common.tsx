import Link from "next/link";
import type { ReactNode } from "react";
import { h } from "@/lib/html";
import { Arrow, BigArrow, Icon } from "./Icon";
import { ACCESS_CODE, EMAIL, GITHUB, LINKEDIN } from "@/data/content";
import type { Project } from "@/data/types";

export const Tags = ({ items, label, className = "tags" }: { items: string[]; label?: string; className?: string }) => (
  <ul className={className} aria-label={label}>
    {items.map((t) => (
      <li key={t} {...h(t)} />
    ))}
  </ul>
);

export const Portrait = ({ lazy = false }: { lazy?: boolean }) => (
  <>
    <img
      className="pt-light"
      src="/img/arpita-light.webp"
      alt="Portrait of Arpita Khobragade"
      width={1254}
      height={1254}
      {...(lazy ? { loading: "lazy" as const, decoding: "async" as const } : {})}
    />
    <img className="pt-dark" src="/img/arpita-dark.webp" alt="" aria-hidden="true" width={1254} height={1254} loading="lazy" decoding="async" />
  </>
);

export const AccessBox = () => (
  <div className="access">
    <span className="a1">The live demo is access-protected to limit API usage.</span>
    <span>
      Access code: <code>{ACCESS_CODE}</code>
    </span>
    <span className="a2">It runs on a free hosting plan, so the first load can take about a minute to wake.</span>
  </div>
);

export function ProjectLinks({ p, detail = true }: { p: Project; detail?: boolean }) {
  return (
    <div className="p-links">
      {p.live && (
        <a className="btn solid" href={p.live} target="_blank" rel="noopener">
          Live Demo <Arrow />
        </a>
      )}
      {p.demo && (
        <a className="btn solid" href={p.demo} target="_blank" rel="noopener">
          Demo Video <Arrow />
        </a>
      )}
      <a className="btn" href={p.gh} target="_blank" rel="noopener">
        GitHub <Arrow />
      </a>
      {p.apk && (
        <a className="arrow-link ink" href={p.apk} rel="noopener">
          APK v1.3 (download) <Arrow />
        </a>
      )}
      {detail && (
        <Link className="arrow-link" href={`/projects/${p.slug}`}>
          View Details <Arrow />
        </Link>
      )}
    </div>
  );
}

export function ConnectBand() {
  return (
    <section className="band section tight" aria-labelledby="cn-h">
      <div className="wrap connect">
        <div className="c-left">
          <h2 id="cn-h">
            Let&apos;s
            <br />
            <em>Connect</em>
          </h2>
          <span className="rule"></span>
          <p className="muted" style={{ fontSize: 15, margin: 0 }}>
            Voice AI, retrieval and reliable systems.
          </p>
        </div>
        <div className="c-mid">
          <ContactRows />
        </div>
        <Link className="c-cta" href="/contact">
          <span className="t">
            Let&apos;s build
            <br />
            reliable AI
            <br />
            together
          </span>
          <BigArrow />
        </Link>
      </div>
    </section>
  );
}

export function ContactRows({ phone }: { phone?: ReactNode }) {
  return (
    <>
      <div className="c-row">
        <Icon name="mail" />
        <span>
          <b>Email</b>
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </span>
      </div>
      {phone}
      <div className="c-row">
        <Icon name="linkedin" />
        <span>
          <b>LinkedIn</b>
          <a href={LINKEDIN} target="_blank" rel="noopener">
            linkedin.com/in/arpita-khobragade
          </a>
        </span>
      </div>
      <div className="c-row">
        <Icon name="github" />
        <span>
          <b>GitHub</b>
          <a href={GITHUB} target="_blank" rel="noopener">
            github.com/ArpitaKhobragade
          </a>
        </span>
      </div>
    </>
  );
}
