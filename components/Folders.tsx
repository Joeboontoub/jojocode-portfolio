"use client";

import { motion } from "motion/react";
import Image from "next/image";
import type { ReactNode } from "react";
import { PROJECTS, SKILLS } from "@/lib/content";
import { T } from "./T";

export type PortfolioTab = "projects" | "stack";
export const TAB_EVENT = "portfolio-tab";

const techCount = SKILLS.reduce((n, g) => n + g.items.length, 0);
const liveCount = PROJECTS.filter((p) => p.live).length;

function Paper({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`absolute overflow-hidden rounded-lg border border-black/10 bg-white shadow-lg transition-transform duration-500 ease-out ${className}`}
    >
      {children}
    </div>
  );
}

function Shot({ src, alt }: { src: string; alt: string }) {
  return <Image src={src} alt={alt} width={400} height={260} className="h-full w-full object-cover object-top" />;
}

const FOLDERS: {
  tab: PortfolioTab;
  count: number;
  label: ReactNode;
  papers: ReactNode;
}[] = [
  {
    tab: "projects",
    count: PROJECTS.length,
    label: <T th="ผลงาน" en="Projects" />,
    papers: (
      <>
        <Paper className="top-[14%] left-[12%] h-[60%] w-[58%] -rotate-6 group-hover:-translate-y-6 group-hover:-rotate-[10deg]">
          <Shot src="/img/mhorporn-dashboard.jpg" alt="" />
        </Paper>
        <Paper className="top-[10%] right-[12%] h-[60%] w-[50%] rotate-3 group-hover:-translate-y-8 group-hover:rotate-6">
          <Shot src="/img/game-cover.jpg" alt="" />
        </Paper>
      </>
    ),
  },
  {
    tab: "stack",
    count: techCount,
    label: <T th="เทคโนโลยี" en="Tech stack" />,
    papers: (
      <>
        <Paper className="top-[12%] left-[10%] h-[60%] w-[56%] -rotate-3 p-3 group-hover:-translate-y-7 group-hover:-rotate-6">
          <p className="font-mono text-[10px] font-semibold text-slate-400">backend.txt</p>
          <p className="mt-1 text-[11px] leading-snug font-semibold text-slate-700">
            Java · Spring Boot · MySQL · REST
          </p>
        </Paper>
        <Paper className="top-[16%] right-[10%] h-[60%] w-[52%] rotate-6 p-3 group-hover:-translate-y-6 group-hover:rotate-[9deg]">
          <p className="font-mono text-[10px] font-semibold text-slate-400">frontend.txt</p>
          <p className="mt-1 text-[11px] leading-snug font-semibold text-slate-700">React · Next.js · Tailwind</p>
        </Paper>
      </>
    ),
  },
  {
    tab: "projects",
    count: liveCount,
    label: <T th="ลองใช้ได้จริง" en="Live demos" />,
    papers: (
      <>
        <Paper className="top-[8%] left-[14%] h-[66%] w-[34%] -rotate-6 group-hover:-translate-y-7 group-hover:-rotate-[9deg]">
          <Shot src="/img/order-storefront.jpg" alt="" />
        </Paper>
        <Paper className="top-[16%] right-[12%] h-[56%] w-[52%] rotate-3 group-hover:-translate-y-6 group-hover:rotate-6">
          <Shot src="/img/order-details.jpg" alt="" />
        </Paper>
      </>
    ),
  },
];

export function Folders() {
  return (
    <div className="mt-28 grid grid-cols-1 gap-8 sm:grid-cols-3 sm:gap-6">
      {FOLDERS.map((f, i) => (
        <motion.a
          key={i}
          href="#portfolio"
          onClick={() => window.dispatchEvent(new CustomEvent<PortfolioTab>(TAB_EVENT, { detail: f.tab }))}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="group relative mx-auto block aspect-[5/4] w-full max-w-[320px] focus-visible:outline-none"
        >
          {/* ด้านหลังแฟ้ม + แถบ / back of the folder + tab */}
          <div className="absolute inset-x-0 top-[8%] bottom-0 rounded-2xl rounded-tl-none bg-gradient-to-b from-[#232c42] to-[#151c2d] ring-1 ring-white/10" />
          <div className="absolute top-0 left-0 h-[12%] w-[42%] rounded-t-xl bg-[#232c42] ring-1 ring-white/10 [clip-path:inset(-2px_-2px_0_-2px)]" />

          {f.papers}

          {/* ด้านหน้าแฟ้ม / front of the folder */}
          <div className="absolute inset-x-0 bottom-0 h-[64%] origin-bottom rounded-2xl border-t border-white/15 bg-gradient-to-b from-[#1b2335]/95 to-[#0c1220] shadow-[0_-12px_30px_-12px_rgba(0,0,0,0.7)] backdrop-blur-sm transition-transform duration-500 ease-out group-hover:[transform:perspective(800px)_rotateX(-14deg)] group-focus-visible:ring-2 group-focus-visible:ring-brand">
            <div className="absolute right-5 bottom-4 left-5 flex items-end justify-between">
              <div>
                <p className="text-3xl leading-none font-extrabold text-white">{f.count}</p>
                <p className="mt-1 text-sm text-slate-400">{f.label}</p>
              </div>
              <span className="rounded-full bg-white/10 px-2.5 py-1 text-xs tracking-widest text-slate-300 transition group-hover:bg-brand group-hover:text-white">
                •••
              </span>
            </div>
          </div>
        </motion.a>
      ))}
    </div>
  );
}
