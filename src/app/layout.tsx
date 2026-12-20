import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Motion from "@/components/Motion";
import { NAME } from "@/data/content";
import "./globals.css";

const SITE = "https://arpita-portfolio-amber.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: `${NAME} | AI Engineer: Voice AI and Retrieval/RAG`, template: `%s | ${NAME}` },
  description:
    "AI Engineer building reliable, traceable AI systems: Voice AI and Retrieval/RAG. Portfolio of Arpita Khobragade, IIT Mandi.",
  openGraph: { type: "website", siteName: NAME },
  icons: { icon: "/favicon.svg" },
};

export const viewport: Viewport = {
  themeColor: "#fafaf8",
  colorScheme: "light dark",
};

/** Applies the saved theme before first paint so there is no flash of the wrong one. */
const THEME_BOOT = `try{document.documentElement.classList.add("js");var t=localStorage.getItem("theme");if(t==="dark"||(t!=="light"&&window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches)){document.documentElement.setAttribute("data-theme","dark");var m=document.querySelector('meta[name=theme-color]');if(m)m.setAttribute("content","#030303")}}catch(e){}`;

const FONTS =
  "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..600;1,9..144,300..600&family=IBM+Plex+Mono:wght@400;500;600&family=Instrument+Sans:wght@400..700&display=swap";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="color-scheme" content="light dark" />
        <meta name="darkreader-lock" />
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOT }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href={FONTS} rel="stylesheet" />
      </head>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Motion />
      </body>
    </html>
  );
}
