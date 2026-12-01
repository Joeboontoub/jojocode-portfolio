"use client";

import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { T } from "./T";

const LINKS = [
  { id: "home", th: "หน้าแรก", en: "Home" },
  { id: "about", th: "เกี่ยวกับ", en: "About" },
  { id: "portfolio", th: "ผลงาน", en: "Portfolio" },
  { id: "contact", th: "ติดต่อ", en: "Contact" },
] as const;

type Id = (typeof LINKS)[number]["id"];
const LIGHT: Id[] = ["portfolio", "contact"]; // ส่วนที่พื้นหลังสว่าง เมนูจะเปลี่ยนเป็นสีขาว

function toggleLang() {
  const html = document.documentElement;
  const next = html.dataset.lang === "th" ? "en" : "th";
  html.dataset.lang = next;
  html.lang = next;
  try {
    localStorage.setItem("lang", next);
  } catch {
    /* private mode: ignore */
  }
}

export function Nav() {
  const [active, setActive] = useState<Id>("home");

  // ไฮไลต์เมนูตามส่วนที่อยู่กลางจอ / highlight the section crossing the middle of the screen
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id as Id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const l of LINKS) {
      const el = document.getElementById(l.id);
      if (el) io.observe(el);
    }
    return () => io.disconnect();
  }, []);

  const light = LIGHT.includes(active);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-4 z-50 flex justify-center px-3">
      <nav
        aria-label="Sections"
        className={`pointer-events-auto flex items-center gap-1 rounded-full border p-1.5 shadow-lg backdrop-blur-xl transition-colors duration-500 ${
          light
            ? "border-black/5 bg-white/85 text-slate-600 shadow-slate-900/10"
            : "border-white/10 bg-ink-2/70 text-slate-300 shadow-black/40"
        }`}
      >
        {LINKS.map((l) => {
          const isActive = active === l.id;
          return (
            <a
              key={l.id}
              href={`#${l.id}`}
              aria-current={isActive ? "true" : undefined}
              className={`relative rounded-full px-3 py-1.5 text-[13px] font-medium transition-colors sm:px-4 sm:text-sm ${
                isActive ? "text-white" : light ? "hover:text-slate-900" : "hover:text-white"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 rounded-full bg-brand shadow-md shadow-brand/40"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                />
              )}
              <span className="relative">
                <T th={l.th} en={l.en} />
              </span>
            </a>
          );
        })}
        <span className={`mx-1 h-5 w-px ${light ? "bg-slate-300" : "bg-white/15"}`} aria-hidden />
        <button
          type="button"
          onClick={toggleLang}
          aria-label="Switch language / เปลี่ยนภาษา"
          className={`rounded-full px-3 py-1.5 font-mono text-xs font-semibold transition-colors ${
            light ? "hover:bg-slate-100 hover:text-slate-900" : "hover:bg-white/10 hover:text-white"
          }`}
        >
          <T th="EN" en="ไทย" />
        </button>
      </nav>
    </header>
  );
}
