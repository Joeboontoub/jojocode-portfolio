// ---------- ข้อมูลติดต่อ (แก้ที่นี่ที่เดียว) / Contact details: edit here only ----------
// อีเมลถูกประกอบตอนเปิดหน้า เพื่อลดการโดนบอทเก็บอีเมลไปส่งสแปม
const CONTACT = {
  emailUser: "joja166776",
  emailDomain: "gmail.com",
  phone: "0948855073",
  linePhone: "0948855073", // LINE: เพิ่มเพื่อนด้วยการค้นหาเบอร์โทร (LINE ไม่มีลิงก์เพิ่มเพื่อนจากเบอร์)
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

  // LINE: กดแล้วคัดลอกเบอร์ และบอกวิธีค้นหาใน LINE
  const line = document.getElementById("contact-line");
  if (!CONTACT.linePhone) { line.hidden = true; return; }
  const pretty = CONTACT.linePhone.replace(/(\d{3})(\d{3})(\d{4})/, "$1-$2-$3");
  line.querySelector(".value").textContent = pretty;
  line.addEventListener("click", async () => {
    let copied = false;
    try { await navigator.clipboard.writeText(CONTACT.linePhone); copied = true; } catch (e) { /* clipboard blocked */ }
    const th = document.documentElement.dataset.lang === "th";
    showToast(th
      ? `${copied ? "คัดลอกเบอร์แล้ว ✓ " : ""}เปิด LINE → เพิ่มเพื่อน → ค้นหา → เบอร์โทรศัพท์ → ${copied ? "วาง" : pretty}`
      : `${copied ? "Number copied ✓ " : ""}In LINE: Add friends → Search → Phone number → ${copied ? "paste" : pretty}`);
  });
}

let toastTimer;
function showToast(text) {
  const toast = document.getElementById("toast");
  toast.textContent = text;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.hidden = true; }, 6000);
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
