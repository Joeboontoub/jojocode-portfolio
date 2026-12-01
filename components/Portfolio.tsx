"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { PROJECTS, SKILLS, type Project } from "@/lib/content";
import { TAB_EVENT, type PortfolioTab } from "./Folders";
import { IconArrowRight, IconChevronLeft, IconChevronRight, IconCode, IconLayers } from "./icons";
import { ProjectDialog } from "./ProjectDialog";
import { B, T } from "./T";

const TABS: { id: PortfolioTab; th: string; en: string; Icon: typeof IconCode }[] = [
  { id: "projects", th: "ผลงาน", en: "Projects", Icon: IconCode },
  { id: "stack", th: "เทคโนโลยี", en: "Tech Stack", Icon: IconLayers },
];

export function Portfolio() {
  const [tab, setTab] = useState<PortfolioTab>("projects");
  const [open, setOpen] = useState<Project | null>(null);

  // แฟ้มในส่วน About กดแล้วเปิดแท็บที่ตรงกัน / folders in About pick the tab
  useEffect(() => {
    const on = (e: Event) => setTab((e as CustomEvent<PortfolioTab>).detail);
    window.addEventListener(TAB_EVENT, on);
    return () => window.removeEventListener(TAB_EVENT, on);
  }, []);

  return (
    <section id="portfolio" className="relative pt-10 pb-24 text-slate-900">
      <div className="relative mx-auto max-w-6xl px-5 lg:px-8">
        {" "}
        <h2 className="sr-only">
          <T th="ผลงาน" en="Portfolio" />
        </h2>
        {/* แท็บ / tabs */}
        <div
          role="tablist"
          aria-label="Portfolio"
          className="relative mx-auto flex max-w-md rounded-2xl bg-white p-1.5 shadow-xl ring-1 shadow-slate-900/10 ring-black/5"
        >
          {TABS.map(({ id, th, en, Icon }) => {
            const active = tab === id;
            return (
              <button
                key={id}
                role="tab"
                type="button"
                aria-selected={active}
                aria-controls={`panel-${id}`}
                onClick={() => setTab(id)}
                className={`relative flex flex-1 flex-col items-center gap-1 rounded-xl py-3 text-sm font-semibold transition-colors ${
                  active ? "text-white" : "text-slate-500 hover:text-slate-900"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="tab-pill"
                    className="absolute inset-0 rounded-xl bg-brand shadow-lg shadow-brand/30"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
                <Icon className="relative" width={18} height={18} />
                <span className="relative">
                  <T th={th} en={en} />
                </span>
              </button>
            );
          })}
        </div>
        <div className="mt-12">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={tab}
              id={`panel-${tab}`}
              role="tabpanel"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.3 }}
            >
              {tab === "projects" ? <ProjectCarousel onOpen={setOpen} /> : <TechStack />}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <ProjectDialog project={open} onClose={() => setOpen(null)} />
    </section>
  );
}

function ProjectCarousel({ onOpen }: { onOpen: (p: Project) => void }) {
  const track = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const go = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector("li");
    el.scrollBy({ left: dir * ((card?.clientWidth ?? 320) + 24), behavior: "smooth" });
  };

  const arrow =
    "absolute top-[38%] z-10 hidden h-11 w-11 place-items-center rounded-full bg-brand text-white shadow-lg shadow-brand/40 transition hover:bg-brand-2 disabled:pointer-events-none disabled:opacity-0 sm:grid";

  return (
    <div className="relative">
      <button
        type="button"
        aria-label="Previous"
        onClick={() => go(-1)}
        disabled={edge.start}
        className={`${arrow} -left-4`}
      >
        <IconChevronLeft />
      </button>
      <button type="button" aria-label="Next" onClick={() => go(1)} disabled={edge.end} className={`${arrow} -right-4`}>
        <IconChevronRight />
      </button>

      <ul
        ref={track}
        onScroll={update}
        className="no-scrollbar -mx-5 flex snap-x snap-mandatory scroll-px-5 gap-6 overflow-x-auto px-5 pt-4 pb-14 lg:-mx-6 lg:scroll-px-6 lg:px-6"
      >
        {PROJECTS.map((p, i) => (
          <motion.li
            key={p.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="w-[82%] shrink-0 snap-start sm:w-[calc(50%-12px)] lg:w-[calc((100%-48px)/3)]"
          >
            <article className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-xl ring-1 shadow-slate-900/[0.08] ring-black/5 transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-slate-900/15">
              <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                <Image
                  src={p.cover.src}
                  alt={p.cover.alt}
                  width={p.cover.w}
                  height={p.cover.h}
                  sizes="(min-width: 1024px) 360px, 80vw"
                  className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
                />
                {p.live && (
                  <span className="absolute top-3 right-3 rounded-full bg-emerald-500 px-2.5 py-1 text-[11px] font-semibold text-white shadow">
                    <T th="ใช้งานได้จริง" en="Live" />
                  </span>
                )}
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className="font-mono text-xs font-semibold text-brand">{p.kicker}</p>
                <h3 className="mt-2 text-lg leading-snug font-bold">
                  <span aria-hidden>{p.emoji} </span>
                  <B v={p.title} />
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-500">
                  <B v={p.summary} />
                </p>
                <button
                  type="button"
                  onClick={() => onOpen(p)}
                  className="mt-5 inline-flex w-fit items-center gap-2 rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white shadow-md shadow-brand/30 transition hover:bg-brand-2"
                >
                  <T th="รายละเอียด" en="Details" />
                  <IconArrowRight width={16} height={16} />
                </button>
              </div>
            </article>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}

function TechStack() {
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      {SKILLS.map((g, i) => (
        <motion.div
          key={g.group}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: i * 0.06 }}
          className="rounded-2xl bg-white p-6 shadow-xl ring-1 shadow-slate-900/[0.06] ring-black/5"
        >
          <h3 className="font-bold">{g.group}</h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {g.items.map((s) => (
              <li
                key={s}
                className="rounded-lg bg-slate-100 px-3 py-1.5 text-sm font-medium text-slate-700 ring-1 ring-slate-200"
              >
                {s}
              </li>
            ))}
          </ul>
        </motion.div>
      ))}
    </div>
  );
}
