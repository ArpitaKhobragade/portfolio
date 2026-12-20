import type { IconName } from "@/data/types";
import { h } from "@/lib/html";

/** 24px outline icon set: 1.6 stroke, round joins. */
const PATHS: Record<Exclude<IconName, "play">, string> = {
  mic: '<rect x="8.5" y="3" width="7" height="12" rx="3.5"/><path d="M5 11.5a7 7 0 0 0 14 0M12 18.5V21"/>',
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.4 15.4L21 21"/>',
  shield: '<path d="M12 3l7.5 2.8v5.7c0 4.5-3 7.9-7.5 9.5-4.5-1.6-7.5-5-7.5-9.5V5.8z"/>',
  layers: '<path d="M12 3.5l8.5 4.5-8.5 4.5L3.5 8z"/><path d="M3.5 12l8.5 4.5 8.5-4.5M3.5 16l8.5 4.5 8.5-4.5"/>',
  code: '<path d="M8 7.5L3.5 12 8 16.5M16 7.5l4.5 4.5-4.5 4.5"/>',
  check: '<circle cx="12" cy="12" r="9"/><path d="M7.9 12.4l2.7 2.7 4.5-4.9"/>',
  brain: '<circle cx="5.5" cy="6.5" r="2"/><circle cx="18.5" cy="6.5" r="2"/><circle cx="12" cy="19.2" r="2"/><path d="M7.1 7.9l3.7 2.8M16.9 7.9l-3.7 2.8M12 13.6v3.6"/>',
  db: '<ellipse cx="12" cy="6" rx="7.5" ry="3"/><path d="M4.5 6v12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3V6M4.5 12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3"/>',
  tool: '<rect x="3" y="4.5" width="18" height="15" rx="2.5"/><path d="M7.5 10l3 2.5-3 2.5M13 15.5h4"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3.8 7l8.2 6 8.2-6"/>',
  linkedin: '<rect x="3" y="3" width="18" height="18" rx="3.5"/><path d="M8 11v6M8 7.8h.01M12 17v-6M12 13.4c0-1.5 1.1-2.4 2.4-2.4s2.6.9 2.6 2.6V17"/>',
  github: '<circle cx="12" cy="12" r="9.5"/><g transform="translate(5.2 5.4) scale(.58)" stroke-width="2.7"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></g>',
  phone: '<rect x="6.5" y="2.5" width="11" height="19" rx="3"/><path d="M10.2 5.7h3.6"/>',
  quote: '<path d="M9.6 7.2C6.4 8.2 4.5 10.6 4.5 14v2.8h5v-5H6.7M19.5 7.2c-3.2 1-5 3.4-5 6.8v2.8h5v-5h-2.8"/>',
  dl: '<path d="M12 3.5v10M7.8 9.8l4.2 4.2 4.2-4.2M4.5 18.5h15"/>',
};

export function Icon({ name, cls = "" }: { name: IconName; cls?: string }) {
  if (name === "play") {
    return (
      <svg className={`ic ${cls}`.trim()} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
        <path d="M8 5.2v13.6a.6.6 0 0 0 .9.5l11-6.8a.6.6 0 0 0 0-1L8.9 4.7a.6.6 0 0 0-.9.5z" />
      </svg>
    );
  }
  return (
    <svg
      className={`ic ${cls}`.trim()}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...h(PATHS[name])}
    />
  );
}

export const Arrow = () => (
  <svg className="arr" viewBox="0 0 22 10" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    <path d="M0 5h20M16 1l4 4-4 4" />
  </svg>
);

export const ArrowLeft = () => (
  <svg className="arr" viewBox="0 0 22 10" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    <path d="M22 5H2M6 1L2 5l4 4" />
  </svg>
);

export const BigArrow = () => (
  <svg viewBox="0 0 34 14" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    <path d="M0 7h32M26 1l6 6-6 6" />
  </svg>
);

export const Mono = () => (
  <svg className="mono" viewBox="0 0 40 40" aria-hidden="true">
    <text x="2" y="17" fontFamily="Fraunces, Georgia, serif" fontSize="19" fontStyle="italic" fill="currentColor">A</text>
    <text x="21.5" y="35" fontFamily="Fraunces, Georgia, serif" fontSize="19" fill="currentColor">K</text>
    <path d="M30.5 7L9.5 34" stroke="currentColor" strokeWidth="1.2" />
  </svg>
);

export const ThemeIcons = () => (
  <>
    <svg className="t-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 14.2A8 8 0 0 1 9.8 4a8 8 0 1 0 10.2 10.2z" />
      <circle cx="17.5" cy="6.5" r="1.3" fill="#0b7a55" stroke="none" />
    </svg>
    <svg className="t-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6" />
    </svg>
  </>
);
