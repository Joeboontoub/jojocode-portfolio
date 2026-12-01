import type { MetadataRoute } from "next";
import { ICONS, ICON_BACKGROUND } from "@/lib/icons";

export const dynamic = "force-static";

// ไอคอนเวลาเพิ่มเว็บลงหน้าจอโฮมบนมือถือ / icons used when the site is added to a phone's home screen
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Prawut Jempit | Junior Software Developer",
    short_name: "Prawut",
    start_url: "/",
    display: "standalone",
    background_color: ICON_BACKGROUND,
    theme_color: "#060a14",
    icons: [
      { src: ICONS.icon192, sizes: "192x192", type: "image/png" },
      { src: ICONS.icon512, sizes: "512x512", type: "image/png" },
    ],
  };
}
