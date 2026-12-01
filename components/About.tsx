"use client";

import { motion } from "motion/react";
import { EDUCATION, EXPERIENCE, type TimelineItem } from "@/lib/content";
import { Folders } from "./Folders";
import { IconPin } from "./icons";
import { B, T } from "./T";

const ease = [0.22, 1, 0.36, 1] as const;

export function About() {
  return (
    <section id="about" className="relative pt-24 pb-28 sm:pt-32">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease }}
          className="text-center text-5xl font-extrabold tracking-tight sm:text-7xl"
        >
          <T
            th={
              <>
                เกี่ยวกับ<span className="text-brand">ผม</span>
              </>
            }
            en={
              <>
                About <span className="text-brand">Me</span>
              </>
            }
          />
        </motion.h2>

        {/* แนะนำสั้น ๆ + การ์ดโค้ด / quick intro + code card */}
        <div className="mt-14 grid items-center gap-8 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease }}
            className="space-y-4 text-slate-300"
          >
            <p className="text-lg leading-relaxed">
              <T
                th="ผมชอบสร้างของที่คนใช้ได้จริง ตั้งแต่ระบบหลังบ้านด้วย Spring Boot แอป Android ไปจนถึงเกมบนเว็บ และใส่ใจเรื่องความปลอดภัยกับการทดสอบเสมอ"
                en="I like building things people actually use: Spring Boot back ends, Android apps, even browser games, always with an eye on security and tests."
              />
            </p>
            <p className="inline-flex items-center gap-2 text-sm text-slate-400">
              <IconPin width={16} height={16} className="text-gold" />
              <T th="ชุมพร · พร้อมย้ายที่ทำงานหรือทำงานแบบ remote" en="Chumphon, Thailand · open to relocation or remote" />
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease, delay: 0.1 }}
            aria-hidden
            className="overflow-hidden rounded-2xl border border-white/10 bg-ink-2/80 shadow-2xl shadow-black/50 backdrop-blur"
          >
            <div className="flex gap-1.5 border-b border-white/5 px-4 py-3">
              <i className="h-3 w-3 rounded-full bg-[#ff5f57]" />
              <i className="h-3 w-3 rounded-full bg-[#febc2e]" />
              <i className="h-3 w-3 rounded-full bg-[#28c840]" />
              <span className="ml-3 font-mono text-xs text-slate-500">Developer.java</span>
            </div>
            <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-6 text-slate-300 sm:text-sm">
              <span className="text-violet-400">public class</span> <span className="text-sky-300">Developer</span>{" "}
              {"{"}
              {"\n  "}
              <span className="text-sky-300">String</span> name ={" "}
              <span className="text-emerald-300">&quot;Prawut Jempit&quot;</span>;{"\n  "}
              <span className="text-sky-300">String</span> degree ={" "}
              <span className="text-emerald-300">&quot;B.Sc. CS&quot;</span>;{"\n  "}
              <span className="text-sky-300">String</span> home ={" "}
              <span className="text-emerald-300">&quot;Chumphon, TH&quot;</span>;{"\n  "}
              <span className="text-sky-300">boolean</span> openToWork = <span className="text-violet-400">true</span>;
              {"\n  "}
              <span className="text-slate-500">{"// learn → build → ship"}</span>
              {"\n}"}
            </pre>
          </motion.div>
        </div>

        {/* ประวัติ / Journey */}
        <div className="mt-24 grid gap-14 lg:grid-cols-2 lg:gap-10">
          <Timeline heading={{ th: "การศึกษา", en: "Education" }} items={EDUCATION} />
          <Timeline heading={{ th: "ประสบการณ์", en: "Experience" }} items={EXPERIENCE} />
        </div>

        <Folders />
      </div>
    </section>
  );
}

function Timeline({ heading, items }: { heading: { th: string; en: string }; items: TimelineItem[] }) {
  return (
    <div>
      <h3 className="mb-8 text-xl font-bold">
        <B v={heading} />
      </h3>
      <ol className="relative space-y-10 border-l border-white/10 pl-8">
        {items.map((it, i) => (
          <motion.li
            key={it.when + it.title.en}
            initial={{ opacity: 0.3, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ margin: "-25% 0px -25% 0px" }}
            transition={{ duration: 0.6, ease }}
            className="relative"
          >
            <span className="absolute top-0 -left-[45px] grid h-7 w-7 place-items-center rounded-full bg-white text-xs font-bold text-ink ring-4 ring-ink">
              {i + 1}
            </span>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="font-semibold text-slate-200">
                <B v={it.org} />
              </p>
              <p className="font-mono text-xs text-slate-500">{it.when}</p>
            </div>
            <p className="mt-1 text-lg font-bold text-white">
              <B v={it.title} />
            </p>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              <B v={it.detail} />
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {it.tags.map((t) => (
                <li
                  key={t.en}
                  className="rounded-md bg-white/5 px-2 py-0.5 text-xs text-slate-400 ring-1 ring-white/10"
                >
                  <B v={t} />
                </li>
              ))}
            </ul>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}
