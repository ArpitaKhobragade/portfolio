export type Pair = [string, string];

export interface Project {
  slug: string;
  num: string;
  name: string;
  kind: string;
  mini_sub: string;
  thumb: string;
  cover: string;
  cover_tall?: boolean;
  desc: string;
  problem: string;
  features: string[];
  tech: string[];
  live?: string;
  demo?: string;
  apk?: string;
  gh: string;
  access?: boolean;
  demo_note?: boolean;
  card_note?: string;
  meta: Pair[];
  lede: string;
  overview: string[];
  problem_full: string;
  solution: string[];
  arch_flow: Pair[];
  arch_text: string[];
  features_full: string[];
  challenges: string[];
  testing: string;
  framing: string;
  limitations: string[];
  gallery?: Pair[];
  phones_gallery?: boolean;
  eval_title?: string;
  eval_rows?: string[][];
  eval_note?: string;
}

export interface Additional {
  name: string;
  kind: string;
  desc: string;
  tech: string[];
  live: string;
  gh: string;
  img: string;
  caveats: string;
}

export interface Job {
  role: string;
  co: string;
  when: string;
  bullets: string[];
  tech: string[];
  link: Pair;
}

export type IconName =
  | "mic" | "search" | "shield" | "layers" | "code" | "check" | "brain" | "db"
  | "tool" | "mail" | "linkedin" | "github" | "phone" | "quote" | "dl" | "play";

export type Principle = [string, string, Pair[]];
export type Skill = [IconName, string, string[]];
export type FocusItem = [IconName, string, string];
export type Achievement = [string, string, string];
