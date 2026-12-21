"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useRef } from "react";
import { CONTACT } from "@/lib/content";
import { IconArrowRight, IconGitHub, IconLinkedIn } from "./icons";
import { T } from "./T";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  // เลื่อนลงแล้วรูปค่อย ๆ ขยับช้ากว่าข้อความ (parallax) / portrait drifts slower than the text
  const photoY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 50]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -60]);
  const wordY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 160]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, reduce ? 1 : 0]);

  return (
    <section id="home" ref={ref} className="relative isolate flex min-h-[100svh] items-end overflow-hidden pt-24">
      <div className="pointer-events-none absolute top-[38%] left-1/2 -z-10 h-[620px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/25 blur-[120px]" />

      {/* คำใหญ่ด้านหลัง / giant word behind the portrait */}
      <motion.p
        aria-hidden
        style={{ y: wordY }}
        className="pointer-events-none absolute inset-x-0 top-20 -z-10 text-center text-[19vw] leading-none font-extrabold tracking-tighter text-transparent select-none [-webkit-text-stroke:1px_rgba(255,255,255,0.09)] lg:top-16 lg:text-[15vw]"
      >
        JOJOCODE
      </motion.p>

      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-end gap-6 px-5 lg:grid-cols-[1fr_auto_1fr] lg:gap-4 lg:px-8">
        {/* ซ้าย: ชื่อ / left: name */}
        <motion.div
          style={{ y: textY, opacity: fade }}
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease, delay: 0.15 }}
          className="order-1 self-center text-center lg:pb-24 lg:text-left"
        >
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70 motion-reduce:hidden" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <T th="พร้อมเริ่มงานทันที" en="Open to work" />
          </p>
          <h1 className="leading-[1.02] font-extrabold tracking-tight">
            <span className="block text-4xl whitespace-nowrap text-brand sm:text-5xl">
              <T th="สวัสดีครับ ผม" en="Hi, I'm" />
            </span>
            <span className="mt-1 block text-5xl text-white sm:text-6xl xl:text-7xl">
              <T
                th={
                  <>
                    ประวุฒิ
                    <br className="hidden lg:block" /> แจ่มพิศ
                  </>
                }
                en={
                  <>
                    Prawut
                    <br className="hidden lg:block" /> Jempit
                  </>
                }
              />
            </span>
          </h1>
          <p className="mt-4 font-mono text-sm text-slate-400 sm:text-base">
            <span className="text-gold">Junior</span> Software Developer
          </p>
          <div className="mt-7 hidden items-center gap-3 lg:flex">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-brand/30 transition hover:-translate-y-0.5 hover:bg-brand-2"
            >
              <T th="ติดต่อผม" en="Contact me" />
            </a>
            <SocialIcons />
          </div>
        </motion.div>

        {/* กลาง: รูป / center: portrait */}
        <motion.div
          style={{ y: photoY }}
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease }}
          className="order-2 mx-auto w-[min(96vw,440px)] sm:w-[500px] lg:w-[min(40vw,580px)]"
        >
          <Image
            src="/img/me.webp"
            alt="Prawut Jempit"
            width={1100}
            height={1313}
            priority
            sizes="(min-width: 1024px) 580px, 500px"
            className="portrait-fade h-auto w-full select-none"
          />
        </motion.div>

        {/* ขวา: แนะนำตัว / right: intro */}
        <motion.div
          style={{ y: textY, opacity: fade }}
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease, delay: 0.3 }}
          className="order-3 -mt-14 self-center pb-14 text-center sm:-mt-20 lg:mt-0 lg:pb-24 lg:text-left"
        >
          <p className="mx-auto max-w-md text-[15px] leading-relaxed text-slate-300 lg:mx-0">
            <T
              th={
                <>
                  เรียนครบหลักสูตร วท.บ. วิทยาการคอมพิวเตอร์ (มสธ.) แล้ว ถนัด <b className="text-white">Java</b>{" "}
                  เคยเปิดร้านของตัวเองและเขียนระบบที่ร้านใช้จริงทุกวัน ตอนนี้กำลังมองหางานสายพัฒนาซอฟต์แวร์ ทุกผลงานมีโค้ดให้ดูครบ
                </>
              }
              en={
                <>
                  Computer Science (B.Sc., STOU), all coursework completed. Strongest in{" "}
                  <b className="text-white">Java</b>. I ran my own shop and built the software it used every day. Every
                  project here comes with full source code.
                </>
              }
            />
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            <a
              href="#portfolio"
              className="group inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-brand/30 transition hover:-translate-y-0.5 hover:bg-brand-2"
            >
              <T th="ดูผลงาน" en="View projects" />
              <IconArrowRight width={16} height={16} className="transition group-hover:translate-x-0.5" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-5 py-3 text-sm font-semibold text-white transition hover:border-white/40 lg:hidden"
            >
              <T th="ติดต่อผม" en="Contact me" />
            </a>
          </div>
          <div className="mt-5 flex justify-center lg:hidden">
            <SocialIcons />
          </div>
        </motion.div>
      </div>
      {/* กลืนขอบล่างของรูปเข้ากับพื้นหลัง / blend the photo into the next section */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-ink to-transparent" />
    </section>
  );
}

function SocialIcons() {
  const cls =
    "grid h-11 w-11 place-items-center rounded-xl border border-white/10 text-slate-300 transition hover:border-white/30 hover:text-white";
  return (
    <div className="flex gap-2">
      <a href={CONTACT.github} target="_blank" rel="noopener" aria-label="GitHub" className={cls}>
        <IconGitHub />
      </a>
      <a href={CONTACT.linkedin} target="_blank" rel="noopener" aria-label="LinkedIn" className={cls}>
        <IconLinkedIn />
      </a>
    </div>
  );
}
