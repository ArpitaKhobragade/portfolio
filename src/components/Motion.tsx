"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

type CountState = { node: Text; orig: string; target: number; fmt: (v: number) => string };
type Counted = HTMLElement & { _count?: CountState };
type Fig = HTMLElement & { _cx?: number; _cy?: number };

const $$ = <T extends Element = HTMLElement>(sel: string) => Array.from(document.querySelectorAll<T>(sel));

/**
 * Scroll and entrance motion for the whole site. It only decorates server-rendered markup
 * (adds classes and inline custom properties) and is skipped for reduced-motion visitors.
 */
export default function Motion() {
  const path = usePathname();

  useEffect(() => {
    const cleanups: Array<() => void> = [];
    const on = <K extends keyof WindowEventMap>(t: K, fn: (e: WindowEventMap[K]) => void, o?: AddEventListenerOptions) => {
      window.addEventListener(t, fn, o);
      cleanups.push(() => window.removeEventListener(t, fn));
    };
    const observe = (cb: IntersectionObserverCallback, opts: IntersectionObserverInit) => {
      const io = new IntersectionObserver(cb, opts);
      cleanups.push(() => io.disconnect());
      return io;
    };
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const phone = window.matchMedia("(max-width:640px)").matches;
    const tablet = window.matchMedia("(max-width:820px)").matches;

    if (!reduce) {
      // 1. headline words rise out of a mask
      const splitIO = observe(
        (entries) =>
          entries.forEach((en) => {
            if (en.isIntersecting) {
              en.target.classList.add("in");
              splitIO.unobserve(en.target);
            }
          }),
        { threshold: 0.2 },
      );
      $$("h1.display, .p-body h2, .connect h2").forEach((head) => {
        let n = 0;
        head.setAttribute("aria-label", (head.textContent ?? "").replace(/\s+/g, " ").trim());
        const walk = (node: Node) => {
          Array.from(node.childNodes).forEach((c) => {
            if (c.nodeType === Node.TEXT_NODE) {
              const frag = document.createDocumentFragment();
              (c.textContent ?? "").split(/(\s+)/).forEach((part) => {
                if (!part) return;
                if (/^\s+$/.test(part)) return void frag.appendChild(document.createTextNode(" "));
                const w = document.createElement("span");
                w.className = "w";
                w.setAttribute("aria-hidden", "true");
                const i = document.createElement("i");
                i.textContent = part;
                i.style.setProperty("--n", String(n++));
                w.appendChild(i);
                frag.appendChild(w);
              });
              c.parentNode?.replaceChild(frag, c);
            } else if (c.nodeType === Node.ELEMENT_NODE && (c as Element).tagName !== "BR") {
              walk(c);
            }
          });
        };
        walk(head);
        head.classList.add("split");
        splitIO.observe(head);
      });

      // 2. hero depth: the portrait drifts up slightly faster than the page
      const hero = document.querySelector<HTMLElement>(".hero");
      if (hero) {
        let pending = false;
        const depth = () => {
          pending = false;
          const y = window.innerWidth > 900 ? Math.min(window.scrollY, hero.offsetHeight) : 0;
          hero.style.setProperty("--py", y.toFixed(1));
        };
        const queue = () => {
          if (!pending) {
            pending = true;
            requestAnimationFrame(depth);
          }
        };
        on("scroll", queue, { passive: true });
        on("resize", queue);
        depth();
      }

      // 3. count-up numbers
      const countIO = observe(
        (entries) =>
          entries.forEach((en) => {
            if (!en.isIntersecting) return;
            countIO.unobserve(en.target);
            const d = (en.target as Counted)._count!;
            let t0: number | null = null;
            const step = (t: number) => {
              if (t0 === null) t0 = t;
              const p = Math.min((t - t0) / 1100, 1);
              const e = 1 - Math.pow(1 - p, 3);
              d.node.nodeValue = d.fmt(d.target * e);
              if (p < 1) requestAnimationFrame(step);
              else d.node.nodeValue = d.orig;
            };
            requestAnimationFrame(step);
          }),
        { threshold: 0.6 },
      );
      $$<Counted>(".stat .n").forEach((el) => {
        let node: ChildNode | null = el.firstChild;
        while (node && !(node.nodeType === Node.TEXT_NODE && /\d/.test(node.nodeValue ?? ""))) node = node.nextSibling;
        if (!node) return;
        const text = node as Text;
        const orig = text.nodeValue ?? "";
        const comma = orig.includes(",");
        el._count = {
          node: text,
          orig,
          target: parseInt(orig.replace(/[^\d]/g, ""), 10),
          fmt: (v) => (comma ? String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, ",") : String(Math.round(v))),
        };
        text.nodeValue = "0";
        countIO.observe(el);
        cleanups.push(() => {
          text.nodeValue = orig;
        });
      });

      // 4. stacked screenshots that spread into the grid as you scroll
      const galleries = $$(".gallery");
      if (galleries.length) {
        const clamp = (v: number) => Math.max(0, Math.min(1, v));
        const state = galleries.map((g) => ({ g, figs: Array.from(g.children) as Fig[], w: 0 }));
        const measure = () =>
          state.forEach((s) => {
            s.figs.forEach((f) => {
              f._cx = f.offsetLeft + f.offsetWidth / 2;
              f._cy = f.offsetTop + f.offsetHeight / 2;
            });
            s.w = s.g.offsetWidth;
          });
        const spread = () => {
          const vh = window.innerHeight;
          const enabled = window.innerWidth > 700;
          state.forEach((s) => {
            const n = s.figs.length;
            const p = enabled ? clamp((vh * 0.95 - s.g.getBoundingClientRect().top) / (vh * 0.6)) : 1;
            const e = 1 - Math.pow(1 - p, 3);
            s.figs.forEach((f, i) => {
              if (e >= 0.999) {
                f.style.transform = "";
                f.style.zIndex = "";
                return;
              }
              const mid = (n - 1) / 2;
              const k = 1 - e;
              const tx = (s.w / 2 - (f._cx ?? 0)) * k + (i - mid) * 12 * k;
              const ty = ((s.figs[0]._cy ?? 0) - (f._cy ?? 0)) * k + (i - mid) * 3 * k;
              f.style.transform = `translate3d(${tx.toFixed(1)}px,${ty.toFixed(1)}px,0) rotate(${((i - mid) * 2.6 * k).toFixed(2)}deg) scale(${(0.8 + 0.2 * e).toFixed(3)})`;
              f.style.zIndex = String(i + 1);
            });
          });
        };
        let queued = false;
        const queue = () => {
          if (queued) return;
          queued = true;
          requestAnimationFrame(() => {
            queued = false;
            spread();
          });
        };
        on("scroll", queue, { passive: true });
        on("resize", () => {
          measure();
          queue();
        });
        on("load", () => {
          measure();
          spread();
        });
        measure();
        spread();
        cleanups.push(() =>
          state.forEach((s) =>
            s.figs.forEach((f) => {
              f.style.transform = "";
              f.style.zIndex = "";
            }),
          ),
        );
      }
    }

    // fan on phones: rows slide in as they enter the screen
    const fan = document.querySelector(".fan");
    if (fan && phone) {
      const cards = Array.from(fan.querySelectorAll(".fcard"));
      if (reduce) cards.forEach((c) => c.classList.add("seen"));
      else {
        const io = observe(
          (es) =>
            es.forEach((e) => {
              if (e.isIntersecting) {
                e.target.classList.add("seen");
                io.unobserve(e.target);
              }
            }),
          { threshold: 0.01 },
        );
        cards.forEach((c) => io.observe(c));
      }
    }

    // phones and small tablets: scroll progress line, drawn rules, cascading lists
    if (tablet && !reduce) {
      const bar = document.createElement("div");
      bar.className = "sp";
      bar.setAttribute("aria-hidden", "true");
      document.body.appendChild(bar);
      cleanups.push(() => bar.remove());
      let ticking = false;
      const progress = () => {
        ticking = false;
        const hgt = document.documentElement.scrollHeight - window.innerHeight;
        bar.style.transform = `scaleX(${hgt > 0 ? Math.min(1, window.scrollY / hgt) : 0})`;
      };
      on(
        "scroll",
        () => {
          if (!ticking) {
            ticking = true;
            requestAnimationFrame(progress);
          }
        },
        { passive: true },
      );
      progress();
      const io2 = observe(
        (es) =>
          es.forEach((e) => {
            if (!e.isIntersecting) return;
            e.target.classList.add(e.target.classList.contains("rule") ? "drawn" : "go");
            io2.unobserve(e.target);
          }),
        { threshold: 0.01 },
      );
      $$(".rule").forEach((r) => io2.observe(r));
      $$("ul.feat, .tags, .focus-list, .ach, .principles, .cards, .skills .sk-tags, .cs-body ul").forEach((l) => {
        if (l.closest(".fan, .marquee, .hdr")) return;
        l.classList.add("casc");
        Array.from(l.children).forEach((c, i) => (c as HTMLElement).style.setProperty("--k", String(Math.min(i, 8))));
        io2.observe(l);
      });
    }

    // reveal on scroll
    const items = $$(".reveal");
    const reveal = observe(
      (entries) =>
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("in");
            reveal.unobserve(en.target);
          }
        }),
      { threshold: 0.01 },
    );
    items.forEach((el) => reveal.observe(el));

    return () => cleanups.forEach((fn) => fn());
  }, [path]);

  return null;
}
