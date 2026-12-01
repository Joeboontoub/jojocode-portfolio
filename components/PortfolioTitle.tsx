"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { T } from "./T";

/** คำว่า PORTFOLIO ตัวใหญ่ที่ขยายขึ้นขณะเลื่อน แล้วพื้นหลังเปลี่ยนจากมืดเป็นสว่าง
 *  Giant word that grows while scrolling, then the page fades from dark to light. */
export function PortfolioTitle() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start end", "end end"] });

  const scale = useTransform(p, [0, 0.55], [reduce ? 1 : 0.55, 1]);
  const bg = useTransform(p, [0.62, 0.9], ["#060a14", "#f3f5fa"]);
  // ตัวอักษรสลับสีช่วงสั้น ๆ ตอนพื้นหลังผ่านครึ่งทาง ไม่ให้เป็นเทาบนเทา
  // Flip the text colour quickly at the midpoint so it never sits grey-on-grey.
  const fg = useTransform(p, [0.74, 0.78], ["#ffffff", "#0b1220"]);
  const lines = useTransform(p, [0.62, 0.9], ["rgba(255,255,255,0.05)", "rgba(11,18,32,0.07)"]);

  return (
    <motion.div ref={ref} style={{ backgroundColor: bg }} className="relative h-[150vh]" aria-hidden>
      <div className="sticky top-0 flex h-[100svh] items-center justify-center overflow-hidden">
        <motion.div className="topo" style={{ color: lines }} />
        <motion.p
          style={{ scale, color: fg }}
          className="relative text-[17vw] leading-none font-extrabold tracking-tighter whitespace-nowrap select-none"
        >
          <T th="ผลงาน" en="PORTFOLIO" />
        </motion.p>
      </div>
    </motion.div>
  );
}
