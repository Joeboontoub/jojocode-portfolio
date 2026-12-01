// ===== ไอคอนเว็บ (favicon) บนแท็บเบราว์เซอร์ / Site icon shown on the browser tab =====
// ไฟล์อยู่ใน public/icons/ / Files live in public/icons/

// เพิ่มเลขนี้ทุกครั้งที่เปลี่ยนไฟล์ไอคอน (ชื่อไฟล์เดิม) เพื่อให้เบราว์เซอร์โหลดไอคอนใหม่แทนตัวที่จำไว้
// Bump this whenever the icon files change under the same names, so browsers drop their cached icon.
const ICON_VERSION = 2;

const v = `?v=${ICON_VERSION}`;

export const ICONS = {
  svg: `/icons/favicon.svg${v}`,
  ico: `/icons/favicon.ico${v}`,
  apple: `/icons/apple-touch-icon.png${v}`,
  icon192: `/icons/icon-192.png${v}`,
  icon512: `/icons/icon-512.png${v}`,
};

export const ICON_BACKGROUND = "#f7f8fa"; // สีพื้นไอคอน ใช้ใน manifest / icon background, used by the manifest
