import { Icon } from "./Icon";
import { EMAIL, GITHUB, LINKEDIN, NAME } from "@/data/content";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap ft">
        <span>© 2026 {NAME}</span>
        <nav className="ft-social" aria-label="Contact links">
          <a href={`mailto:${EMAIL}`}>
            <Icon name="mail" />
            <span>Email</span>
          </a>
          <a href={LINKEDIN} target="_blank" rel="noopener">
            <Icon name="linkedin" />
            <span>LinkedIn</span>
          </a>
          <a href={GITHUB} target="_blank" rel="noopener">
            <Icon name="github" />
            <span>GitHub</span>
          </a>
        </nav>
      </div>
    </footer>
  );
}
