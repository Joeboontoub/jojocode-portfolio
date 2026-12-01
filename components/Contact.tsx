"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { useEffect, useState, type ReactNode } from "react";
import { CONTACT } from "@/lib/content";
import { IconChat, IconExternal, IconGitHub, IconLinkedIn, IconMail, IconPhone, IconPin } from "./icons";
import { T } from "./T";

const ease = [0.22, 1, 0.36, 1] as const;

export function Contact() {
  // ประกอบอีเมล/เบอร์โทรในเบราว์เซอร์ ไม่ให้อยู่ใน HTML ตรง ๆ / assembled client-side, away from scrapers
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- intentionally client-only
    setEmail(`${CONTACT.emailUser}@${CONTACT.emailDomain}`);
    setPhone(CONTACT.phone);
  }, []);
  const phonePretty = phone.replace(/(\d{3})(\d{3})(\d{4})/, "$1-$2-$3");

  return (
    <section id="contact" className="relative pt-16 pb-10 text-slate-900">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease }}
          className="text-center text-5xl font-extrabold tracking-tight sm:text-6xl"
        >
          <T
            th={
              <>
                ติดต่อ<span className="text-brand">ผม</span>
              </>
            }
            en={
              <>
                Get in <span className="text-brand">touch</span>
              </>
            }
          />
        </motion.h2>

        <div className="mt-12 grid gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          {/* ช่องทางติดต่อ / contact list */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease }}
            className="rounded-3xl bg-white p-3 shadow-xl ring-1 shadow-slate-900/[0.08] ring-black/5"
          >
            <ul>
              <Row
                icon={<IconMail />}
                color="bg-rose-500"
                label="Email"
                value={email || "…"}
                href={email ? `mailto:${email}` : undefined}
              />
              <Row
                icon={<IconPhone />}
                color="bg-sky-500"
                label={<T th="โทร" en="Phone" />}
                value={phonePretty || "…"}
                href={phone ? `tel:${phone}` : undefined}
              />
              <Row
                icon={<IconChat />}
                color="bg-[#06c755]"
                label="LINE"
                value={<T th="แตะเพื่อเพิ่มเพื่อน" en="Tap to add me" />}
                href={CONTACT.lineUrl}
                external
              />
              <Row
                icon={<IconGitHub />}
                color="bg-slate-900"
                label="GitHub"
                value={CONTACT.githubUser}
                href={CONTACT.github}
                external
              />
              <Row
                icon={<IconLinkedIn />}
                color="bg-[#0a66c2]"
                label="LinkedIn"
                value={CONTACT.linkedinUser}
                href={CONTACT.linkedin}
                external
              />
            </ul>
          </motion.div>

          {/* ชวนร่วมงาน / call to action */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease, delay: 0.1 }}
            className="relative isolate flex flex-col justify-between overflow-hidden rounded-3xl bg-ink p-8 text-white shadow-xl shadow-slate-900/20 sm:p-10"
          >
            <div className="topo -z-10 text-white/[0.06]" />
            <div className="absolute -top-24 -right-24 -z-10 h-72 w-72 rounded-full bg-brand/40 blur-3xl" />
            <div className="flex items-start gap-5">
              <div className="h-20 w-20 shrink-0 overflow-hidden rounded-2xl bg-gradient-to-b from-brand to-brand-2 ring-2 ring-white/10">
                <Image src="/img/me-avatar.webp" alt="" width={240} height={240} className="h-full w-full" />
              </div>
              <div>
                <p className="text-2xl leading-snug font-bold sm:text-3xl">
                  <T th="มาทำงานด้วยกันไหมครับ?" en="Let's build something together" />
                </p>
                <p className="mt-2 inline-flex items-center gap-2 text-sm text-slate-400">
                  <IconPin width={15} height={15} className="text-gold" />
                  <T th="ชุมพร ประเทศไทย" en="Chumphon, Thailand" />
                </p>
              </div>
            </div>
            <p className="mt-8 max-w-lg leading-relaxed text-slate-300">
              <T
                th="สนใจร่วมงาน ติดต่อได้ทุกช่องทางครับ พร้อมเริ่มงานทันที ย้ายที่ทำงานได้ หรือทำงานแบบ remote"
                en="Happy to talk about any opportunity. I can start right away and I'm open to relocation or remote work."
              />
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={email ? `mailto:${email}` : "#contact"}
                className="inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-3 text-sm font-semibold shadow-lg shadow-brand/30 transition hover:-translate-y-0.5 hover:bg-brand-2"
              >
                <IconMail width={17} height={17} />
                <T th="ส่งอีเมล" en="Email me" />
              </a>
              <a
                href={CONTACT.lineUrl}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-5 py-3 text-sm font-semibold transition hover:border-white/40"
              >
                <IconChat width={17} height={17} />
                <T th="แอด LINE" en="Add on LINE" />
              </a>
            </div>
          </motion.div>
        </div>

        <footer className="mt-20 text-center text-xs text-slate-500">
          © 2026 <span className="font-semibold text-slate-700">Prawut Jempit</span> · JoJoCode ·{" "}
          <T th="สร้างด้วย Next.js + Tailwind CSS" en="Built with Next.js + Tailwind CSS" />
        </footer>
      </div>
    </section>
  );
}

function Row({
  icon,
  color,
  label,
  value,
  href,
  external,
}: {
  icon: ReactNode;
  color: string;
  label: ReactNode;
  value: ReactNode;
  href?: string;
  external?: boolean;
}) {
  return (
    <li>
      <a
        href={href ?? "#contact"}
        {...(external ? { target: "_blank", rel: "noopener" } : {})}
        className="group flex items-center gap-4 rounded-2xl p-3 transition hover:bg-slate-50"
      >
        <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl text-white ${color}`}>{icon}</span>
        <span className="min-w-0 flex-1">
          <span className="block text-sm font-semibold">{label}</span>
          <span className="block truncate text-sm text-slate-500">{value}</span>
        </span>
        <IconExternal width={16} height={16} className="text-slate-300 transition group-hover:text-brand" />
      </a>
    </li>
  );
}
