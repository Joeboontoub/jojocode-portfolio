import type { ReactNode } from "react";
import type { Bi } from "@/lib/content";

/** ข้อความสองภาษา: แสดงเฉพาะภาษาที่เลือก (ซ่อนด้วย CSS ใน globals.css)
 *  Bilingual text: both are in the HTML, CSS hides the language not selected. */
export function T({ th, en }: { th: ReactNode; en: ReactNode }) {
  return (
    <>
      <span lang="th">{th}</span>
      <span lang="en">{en}</span>
    </>
  );
}

export function B({ v }: { v: Bi }) {
  return <T th={v.th} en={v.en} />;
}
