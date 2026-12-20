<div align="center">

# Arpita Khobragade — Portfolio

**AI Engineer in the making: Voice AI, retrieval and reliable systems.**

A fast, accessible, editorial-style portfolio with five full case studies and a light / dark theme.

[**Live site →**](https://arpita-portfolio-amber.vercel.app)

![Next.js](https://img.shields.io/badge/Next.js-16-0b7a55?style=flat-square&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-0b7a55?style=flat-square&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-0b7a55?style=flat-square&logo=typescript&logoColor=white)
![Static export](https://img.shields.io/badge/output-static%20export-0b7a55?style=flat-square)

<a href="https://arpita-portfolio-amber.vercel.app">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/home-dark.png">
    <img src="docs/home-light.png" alt="Home page of the portfolio" width="880">
  </picture>
</a>

</div>

---

## Contents

- [Screenshots](#screenshots)
- [Highlights](#highlights)
- [Tech stack](#tech-stack)
- [Quick start](#quick-start)
- [Editing the content](#editing-the-content)
- [Project structure](#project-structure)
- [How it works](#how-it-works)
- [Design system](#design-system)
- [Accessibility](#accessibility)
- [Responsive behaviour](#responsive-behaviour)
- [Deployment](#deployment)
- [Contact form](#contact-form)
- [Credits](#credits)
- [Copyright](#copyright)

---

## Screenshots

| Light | Dark |
|---|---|
| ![Home, light theme](docs/home-light.png) | ![Home, dark theme](docs/home-dark.png) |
| ![Projects page with the fan of cards](docs/projects.png) | ![A case study page in the dark theme](docs/case-study-dark.png) |

## Highlights

| | |
|---|---|
| **Five case studies** | Talkzy, Pooja, Penny, SynchronikAI and LabScan, each with the problem, architecture, features, engineering challenges and limits. |
| **Light and dark theme** | Follows the device setting on the first visit. A header button switches themes and the choice is remembered. Each theme has its own portrait. |
| **Typed content** | All copy lives in one typed data file. The compiler catches a missing field before it ships. |
| **Fully static** | Every page is pre-rendered at build time and served from a CDN. No server and no database. |
| **Considered motion** | Headline reveals, count-up numbers, a scrolling keyword band and a fan of project cards. All of it is switched off for visitors who ask for reduced motion. |
| **Responsive** | Phone-first: a one-row nav on small screens, a menu on tablets, the full header on laptops. |

## Tech stack

| Layer | Choice |
|---|---|
| Framework | [Next.js 16](https://nextjs.org) (App Router, static export) |
| UI | React 19 with server components by default; client components only where state is needed |
| Language | TypeScript in strict mode |
| Styling | Hand-written CSS with custom properties and a `data-theme` switch, no CSS framework |
| Fonts | Fraunces, Instrument Sans and IBM Plex Mono from Google Fonts |
| Hosting | Vercel (any static host works) |

## Quick start

You need **Node.js 20.9 or newer**.

```bash
npm install
npm run dev        # http://localhost:3000
```

Other scripts:

```bash
npm run typecheck  # TypeScript, no emit
npm run build      # pre-renders every page into ./out
npm run start      # serves ./out locally
```

## Editing the content

Everything you read on the site comes from **`src/data/content.ts`**, and its shapes are defined in **`src/data/types.ts`**.

| To change… | Edit in `content.ts` |
|---|---|
| Name, email, links, resume path | `NAME`, `EMAIL`, `LINKEDIN`, `GITHUB`, `RESUME` |
| Home headline, intro and focus tags | `HEADLINE`, `INTRO`, `FOCUS_TAGS`, `FOCUS` |
| Any project (description, tech, links, screenshots) | the matching entry in `PROJECTS` |
| About text, principles, achievements | `BIO`, `JOURNEY`, `PRINCIPLES`, `ACHIEVEMENTS` |
| Roles and skills | `JOBS`, `SKILLS` |

Add a project by appending an object to `PROJECTS`. Its case-study page at `/projects/<slug>` is created automatically.

## Project structure

```text
.
├── public/
│   ├── img/                    # WebP screenshots, portraits and project covers
│   └── Arpita_Khobragade_Resume.pdf
└── src/
    ├── app/
    │   ├── layout.tsx          # fonts, theme boot script, header, footer
    │   ├── page.tsx            # home
    │   ├── about/ experience/ contact/ projects/
    │   ├── projects/[slug]/    # one statically generated case study per project
    │   └── globals.css         # design tokens, layout, themes, motion
    ├── components/
    │   ├── Header.tsx          # nav, mobile menu, theme switch   (client)
    │   ├── Motion.tsx          # scroll and entrance motion       (client)
    │   ├── ContactForm.tsx     # validation and submission        (client)
    │   ├── Common.tsx          # tags, portrait, connect band, project links
    │   └── Icon.tsx            # the icon set and logo mark
    └── data/
        ├── content.ts          # all copy and project data
        └── types.ts            # Project, Job, Skill and other types
```

## How it works

- **Static export.** `next.config.ts` sets `output: "export"`, so `npm run build` writes plain HTML, CSS and JavaScript to `out/`.
- **Server components first.** Pages render on the server at build time. Only the header, the motion layer and the contact form ship client JavaScript.
- **Case studies from data.** `generateStaticParams` builds a case study for every entry in `PROJECTS`, and unknown slugs return the 404 page.
- **No theme flash.** A tiny inline script in `<head>` picks the theme before the first paint: the saved choice if there is one, otherwise the device's light or dark setting. The toggle then flips `data-theme="dark"` on `<html>`.
- **No forced dark mode.** The page declares `color-scheme: light dark`, so browsers that auto-darken web pages leave it alone and show the designed dark theme and portrait instead.
- **Motion as decoration.** `Motion.tsx` only adds classes and custom properties to server-rendered markup, so the content is readable without JavaScript and untouched when the visitor prefers reduced motion.

## Design system

An editorial look: generous white space, large serif headlines with one italic accent word, quiet monospaced labels and a single emerald accent.

**Typography**

| Role | Font | Used for |
|---|---|---|
| Display | Fraunces | Headlines, project names, numbers |
| Body | Instrument Sans | Paragraphs and interface text |
| Labels | IBM Plex Mono | Eyebrows, tabs, buttons, tags |

**Colour tokens** (CSS custom properties in `src/app/globals.css`)

| Token | Light | Dark |
|---|---|---|
| `--bg` | `#fefefe` | `#030303` |
| `--green` (accent) | `#0b7a55` | `#2db386` |

**Components:** specimen-style project cards with corner ticks, a fan of cards on the Projects page, and outlined icons drawn on a 24px grid with a 1.6 stroke.

## Accessibility

- Semantic landmarks (`header`, `nav`, `main`, `footer`) and a visible **skip to content** link.
- The current page is marked with `aria-current="page"` in the navigation.
- A clear `:focus-visible` outline on every interactive element.
- The theme button carries a descriptive `aria-label` and an `aria-pressed` state.
- Every informative image has alt text. Decorative graphics are hidden from assistive technology.
- Form fields have visible labels, errors are announced through a polite live region, and a hidden honeypot field catches bots.
- `prefers-reduced-motion` turns off animations and smooth scrolling.

## Responsive behaviour

| Width | Layout |
|---|---|
| ≤ 640px | Logo and theme button on top, all five tabs in one row, single-column content, projects as a compact list |
| 641 – 1060px | Menu button and theme button |
| ≥ 1061px | Full-width header with the tabs centred and the theme button at the far right, plus the fan of project cards |

## Deployment

The output is a plain static site, so any static host works.

**Vercel** detects Next.js automatically: import the repository and deploy, or run:

```bash
npm i -g vercel
vercel deploy --prod
```

**GitHub Pages:** run `npm run build` and publish the `out/` folder.

## Contact form

The form posts to [Web3Forms](https://web3forms.com). The access key is `FORM_ACCESS_KEY` in `src/data/content.ts`. Web3Forms keys are meant to be public, because they only allow sending to the address they were created for. To use your own, create a key at web3forms.com and replace the value. If the key is left empty, the form opens the visitor's email app with the message filled in.

## Credits

- **Fonts:** [Fraunces](https://fonts.google.com/specimen/Fraunces), [Instrument Sans](https://fonts.google.com/specimen/Instrument+Sans) and [IBM Plex Mono](https://fonts.google.com/specimen/IBM+Plex+Mono), all under the SIL Open Font License.
- **Icons:** drawn for this site on a shared 24px grid. The outlined GitHub glyph is adapted from [Feather](https://feathericons.com) (MIT).
- **Screenshots and photos:** the author's own.

## Copyright

© 2026 Arpita Khobragade. All rights reserved. The text, project write-ups, screenshots and photographs are not licensed for reuse. Please ask before copying them.
