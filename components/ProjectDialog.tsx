"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import type { Project } from "@/lib/content";
import { IconClose, IconExternal } from "./icons";
import { B, T } from "./T";

/** หน้าต่างรายละเอียดผลงาน ใช้ <dialog> ของเบราว์เซอร์ (กด Esc ปิดได้ และโฟกัสอยู่ในหน้าต่าง)
 *  Project details in a native <dialog>: Esc closes it and focus stays inside. */
export function ProjectDialog({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (project && !d.open) d.showModal();
    if (!project && d.open) d.close();
  }, [project]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()} // คลิกนอกกล่องเพื่อปิด / click backdrop to close
      aria-labelledby="project-dialog-title"
      className="project-dialog w-[min(920px,calc(100vw-2rem))] overflow-hidden rounded-3xl bg-white p-0 text-slate-900 shadow-2xl"
    >
      {project && (
        <div className="max-h-[calc(100dvh-2rem)] overflow-y-auto">
          <div className="sticky top-0 z-10 flex justify-end p-3">
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="grid h-10 w-10 place-items-center rounded-full bg-white/90 text-slate-700 shadow ring-1 ring-black/5 backdrop-blur hover:bg-slate-100"
            >
              <IconClose />
            </button>
          </div>

          <div className="-mt-16 flex gap-3 overflow-x-auto bg-slate-100 px-6 pt-16 pb-6">
            {project.gallery.map((g) => (
              <Image
                key={g.src}
                src={g.src}
                alt={g.alt}
                width={g.w}
                height={g.h}
                sizes="600px"
                className={`h-56 w-auto shrink-0 rounded-xl object-cover shadow-md ring-1 ring-black/5 sm:h-72 ${g.phone ? "" : "max-w-[85%]"}`}
              />
            ))}
          </div>

          <div className="p-6 sm:p-8">
            <p className="font-mono text-xs font-semibold text-brand">{project.kicker}</p>
            <h3 id="project-dialog-title" className="mt-2 text-2xl leading-snug font-extrabold">
              <span aria-hidden>{project.emoji} </span>
              <B v={project.title} />
            </h3>
            <p className="mt-4 leading-relaxed text-slate-600">
              <B v={project.description} />
            </p>
            <ul className="mt-5 space-y-2">
              {project.points.map((pt) => (
                <li key={pt.en} className="flex gap-3 text-sm leading-relaxed text-slate-700">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                  <span>
                    <B v={pt} />
                  </span>
                </li>
              ))}
            </ul>
            <ul className="mt-6 flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <li
                  key={t}
                  className="rounded-lg bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600 ring-1 ring-slate-200"
                >
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              {project.links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex items-center gap-2 rounded-xl bg-ink px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand"
                >
                  <B v={l.label} />
                  <IconExternal width={15} height={15} />
                </a>
              ))}
            </div>
            <p className="mt-6 text-xs text-slate-400">
              <T
                th="ทุกโปรเจกต์มี README สองภาษา ภาพหน้าจอ และวิธีรัน"
                en="Each project has a bilingual README, screenshots and run instructions."
              />
            </p>
          </div>
        </div>
      )}
    </dialog>
  );
}
