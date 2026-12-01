"use client";

import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";

// ผู้ใช้ที่ตั้งค่า "ลดการเคลื่อนไหว" จะไม่เห็นแอนิเมชันเลื่อน/ขยาย
// Respects the visitor's prefers-reduced-motion setting.
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
