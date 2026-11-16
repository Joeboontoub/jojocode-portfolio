// ---------- ข้อมูลติดต่อ (แก้ที่นี่ที่เดียว) / Contact details: edit here only ----------
// อีเมลถูกประกอบตอนเปิดหน้า เพื่อลดการโดนบอทเก็บอีเมลไปส่งสแปม
const CONTACT = {
  emailUser: "joja166776",
  emailDomain: "gmail.com",
  phone: "0948855073",
  lineUrl: "https://line.me/ti/p/6jJz_Gv6fz", // ลิงก์เพิ่มเพื่อนจาก QR code ของฉัน (LINE → เพิ่มเพื่อน → QR code)
};

function setupContact() {
  const email = CONTACT.emailUser && CONTACT.emailDomain ? `${CONTACT.emailUser}@${CONTACT.emailDomain}` : "";
  const items = [
    ["contact-email", email, email && `mailto:${email}`],
    ["contact-phone", CONTACT.phone && CONTACT.phone.replace(/(\d{3})(\d{3})(\d{4})/, "$1-$2-$3"), CONTACT.phone && `tel:${CONTACT.phone}`],
  ];
  for (const [id, text, href] of items) {
    const el = document.getElementById(id);
    if (!el) continue;
    if (!text) { el.hidden = true; continue; } // ยังไม่ได้ใส่ข้อมูล: ซ่อนไว้
    el.querySelector(".value").textContent = text;
    el.href = href;
  }

  // LINE: แตะแล้วเปิดหน้าเพิ่มเพื่อนในแอป LINE ทันที
  const line = document.getElementById("contact-line");
  if (CONTACT.lineUrl) line.href = CONTACT.lineUrl;
  else line.hidden = true;
}

// ---------- สลับภาษา ไทย/อังกฤษ / Language toggle ----------
function readSavedLang() {
  try { return localStorage.getItem("lang"); } catch (e) { return null; }
}
function saveLang(lang) {
  try { localStorage.setItem("lang", lang); } catch (e) { /* private mode: ignore */ }
}
function setLang(lang) {
  document.documentElement.dataset.lang = lang;
  document.documentElement.lang = lang;
}

const fromUrl = new URLSearchParams(location.search).get("lang");
const browserLang = (navigator.language || "").toLowerCase().startsWith("th") ? "th" : "en";
setLang(["th", "en"].includes(fromUrl) ? fromUrl : readSavedLang() || browserLang);

document.querySelector(".lang-toggle").addEventListener("click", () => {
  const next = document.documentElement.dataset.lang === "th" ? "en" : "th";
  setLang(next);
  saveLang(next);
});

setupContact();
