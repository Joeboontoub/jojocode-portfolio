// ===== เนื้อหาทั้งหมดของเว็บ (แก้ที่นี่ที่เดียว) / All site content: edit here =====

export type Bi = { th: string; en: string };

// ---------- ข้อมูลติดต่อ / Contact details ----------
// อีเมลถูกประกอบตอนเปิดหน้าในเบราว์เซอร์ เพื่อลดการโดนบอทเก็บอีเมลไปส่งสแปม
// The email is assembled in the browser so it never appears whole in the HTML.
export const CONTACT = {
  emailUser: "joja166776",
  emailDomain: "gmail.com",
  phone: "0948855073",
  lineUrl: "https://line.me/ti/p/6jJz_Gv6fz", // ลิงก์เพิ่มเพื่อนจาก QR code (LINE → เพิ่มเพื่อน → QR code)
  github: "https://github.com/Joeboontoub",
  githubUser: "Joeboontoub",
  linkedin: "https://www.linkedin.com/in/prawut-jempit",
  linkedinUser: "prawut-jempit",
};

// ---------- ผลงาน / Projects ----------
export type Img = { src: string; w: number; h: number; alt: string; phone?: boolean };

export type Project = {
  id: string;
  emoji: string;
  kicker: string;
  title: Bi;
  summary: Bi; // ย่อ ใช้บนการ์ด / short, for the card
  description: Bi; // เต็ม ใช้ในหน้าต่างรายละเอียด / full, for the dialog
  points: Bi[];
  tech: string[];
  cover: Img;
  gallery: Img[];
  links: { label: Bi; href: string }[];
  live?: boolean;
};

export const PROJECTS: Project[] = [
  {
    id: "mhorporn",
    emoji: "🏥",
    kicker: "Java · Spring Boot · Android",
    title: { th: "ระบบคิวโรงพยาบาล หมอพรออนไลน์", en: "MhorPorn Hospital Queue" },
    summary: {
      th: "จองคิวจากบ้านผ่านแอป Android หรือเว็บ ติดตามคิวและรับแจ้งเตือนแบบเรียลไทม์",
      en: "Book a hospital queue from home on Android or web, track it and get real-time alerts.",
    },
    description: {
      th: "ผู้ป่วยจองคิวจากบ้านผ่านแอป Android หรือเว็บ ติดตามได้ว่าอีกกี่คิวจะถึงห้องตรวจ และได้รับแจ้งเตือนแม้ปิดจอเมื่อเหลือ 5 คิว ฝั่งพยาบาล/แพทย์มีหน้าคัดกรอง เรียกเข้าห้องตรวจ และจอ TV อัปเดตแบบเรียลไทม์",
      en: "Patients book from home (Android app or web), see how many queues are ahead, and get a push alert even with the screen off when 5 remain. Nurses and doctors get triage, call-in and a TV display, all updated in real time.",
    },
    points: [
      {
        th: "ส่ง WebSocket และแจ้งเตือนหลัง transaction commit หน้าจอไม่อ่านเจอข้อมูลเก่า",
        en: "WebSocket events and alerts fire after the transaction commits, so screens never read stale data",
      },
      {
        th: "REST API ใช้ร่วมกันระหว่างเว็บและแอป, BCrypt, ลิงก์สถานะเป็น UUID",
        en: "One service layer shared by web and app, BCrypt passwords, UUID status links",
      },
    ],
    tech: ["Java 21", "Spring Boot 3", "MySQL", "WebSocket/STOMP", "Firebase Cloud Messaging", "Android", "Retrofit"],
    cover: { src: "/img/mhorporn-dashboard.jpg", w: 1000, h: 750, alt: "MhorPorn nurse dashboard" },
    gallery: [
      { src: "/img/mhorporn-dashboard.jpg", w: 1000, h: 750, alt: "MhorPorn nurse dashboard" },
      { src: "/img/mhorporn-tv.jpg", w: 1000, h: 563, alt: "MhorPorn TV queue display" },
      { src: "/img/app-status.jpg", w: 500, h: 1114, alt: "MhorPorn Android app queue status", phone: true },
      { src: "/img/mhorporn-booking.jpg", w: 480, h: 1000, alt: "MhorPorn booking screen", phone: true },
    ],
    links: [
      {
        label: { th: "GitHub · Server", en: "GitHub · Server" },
        href: "https://github.com/Joeboontoub/MhorPorn-Queue-System",
      },
      {
        label: { th: "GitHub · Android", en: "GitHub · Android" },
        href: "https://github.com/Joeboontoub/MhorPorn-Queue-App",
      },
    ],
  },
  {
    id: "order-in-store",
    emoji: "🥪",
    kicker: "JavaScript · Firebase · Cloudflare Workers",
    title: { th: "ระบบร้านแซนวิช (ใช้งานจริง 2022–2025)", en: "Order-in-Store (used in my shop 2022–2025)" },
    summary: {
      th: "ออร์เดอร์ออนไลน์และหน้าร้านตัดสต็อกจากที่เดียวกันแบบเรียลไทม์ แจ้งเตือนเข้า Telegram",
      en: "Online and walk-in orders share one real-time stock, with Telegram alerts for new orders.",
    },
    description: {
      th: "ลูกค้าสั่งออนไลน์ ขายหน้าร้าน และตัดสต็อกจากที่เดียวกันแบบเรียลไทม์ ออร์เดอร์ใหม่เด้งเข้า Telegram ภายหลังผมทบทวนโค้ดของตัวเองและแก้ด้านความปลอดภัยทั้งหมด",
      en: "Online orders and walk-in sales deduct from one real-time stock; new orders alert my phone on Telegram. Later I reviewed my own code and hardened its security.",
    },
    points: [
      {
        th: "ย้าย token ไป Cloudflare Worker + บัญชีบอทแบบสิทธิ์น้อยที่สุด",
        en: "Moved the bot token into a Cloudflare Worker with a least-privilege bot account",
      },
      {
        th: "Firestore Security Rules ปกป้องข้อมูลลูกค้า (PDPA) พร้อมชุดทดสอบ 55 ข้อ",
        en: "Firestore Security Rules protect customer data (PDPA), with 55 automated tests",
      },
    ],
    tech: ["JavaScript", "Firestore", "Firebase Auth", "Cloudflare Workers", "Telegram Bot API"],
    cover: { src: "/img/order-details.jpg", w: 1000, h: 594, alt: "Order management page" },
    gallery: [
      { src: "/img/order-details.jpg", w: 1000, h: 594, alt: "Order management page" },
      { src: "/img/order-storefront.jpg", w: 500, h: 974, alt: "Storefront on a phone", phone: true },
    ],
    links: [
      { label: { th: "เปิดเว็บ", en: "Live site" }, href: "https://jojutjan.web.app" },
      { label: { th: "GitHub", en: "GitHub" }, href: "https://github.com/Joeboontoub/order-in-store" },
    ],
    live: true,
  },
  {
    id: "she-likes-you",
    emoji: "🎮",
    kicker: "Unity · C# · WebGL",
    title: { th: 'เกมสยองขวัญ "เธอ ชอบ คุณ"', en: 'Horror game "She Likes You"' },
    summary: {
      th: "เกมสยองขวัญมุมมองบุคคลที่หนึ่ง เล่นบนเบราว์เซอร์ได้ทั้งคอมและมือถือ",
      en: "First-person horror game that runs in the browser on desktop and mobile.",
    },
    description: {
      th: 'เกมสยองขวัญมุมมองบุคคลที่หนึ่ง เล่นบนเบราว์เซอร์ได้ทั้งคอมและมือถือ ต้องเก็บของ 9 ชิ้นในตึกยามค่ำคืน โดยมี "เธอ" คอยหลอกหลอน',
      en: 'First-person horror game that runs in the browser on desktop and mobile: collect 9 belongings in an office building at night while "she" haunts you.',
    },
    points: [
      {
        th: "เขียนเองทั้ง AI ผี (ไล่ล่า, คลานบนเพดาน, โผล่ด้านหลังเฉพาะจุดที่มองเห็นได้), ระบบภารกิจ และลิฟต์ที่ใช้งานได้จริง",
        en: "Wrote the ghost AI (chase, ceiling crawl, appearing behind you only in line of sight), mission system and a working elevator",
      },
      {
        th: "ปุ่มควบคุมบนมือถือ เมนูสร้างจากโค้ดทั้งหมด และแก้การแสดงสระ/วรรณยุกต์ไทย",
        en: "Touch controls for phones, menus built entirely from code, and correct Thai text rendering",
      },
    ],
    tech: ["Unity", "C#", "WebGL", "Firebase Hosting"],
    cover: { src: "/img/game-cover.jpg", w: 1200, h: 674, alt: "She Likes You game cover" },
    gallery: [{ src: "/img/game-cover.jpg", w: 1200, h: 674, alt: "She Likes You game cover" }],
    links: [
      { label: { th: "เล่นเกม", en: "Play" }, href: "https://mybuildinggame.web.app/" },
      { label: { th: "ดูวิดีโอ", en: "Video" }, href: "https://youtu.be/ygsUEgjmWmQ" },
      { label: { th: "GitHub", en: "GitHub" }, href: "https://github.com/Joeboontoub/SheLikesYou-Portfolio" },
    ],
    live: true,
  },
];

// ---------- ทักษะ / Skills ----------
export const SKILLS: { group: string; items: string[] }[] = [
  { group: "Backend", items: ["Java", "Spring Boot", "Spring Security", "REST API", "WebSocket", "MySQL", "JPA"] },
  {
    group: "Frontend",
    items: ["React", "Next.js", "Tailwind CSS", "JavaScript", "TypeScript", "HTML", "CSS", "Bootstrap", "Thymeleaf"],
  },
  { group: "Mobile & Game", items: ["Android (Java)", "Retrofit", "Unity", "C#"] },
  {
    group: "Cloud & Tools",
    items: ["Firebase", "Cloudflare Workers", "Git / GitHub", "Maven / Gradle", "Firebase Emulator"],
  },
];

// ---------- ประวัติ / Journey ----------
export type TimelineItem = {
  when: string;
  org: Bi;
  title: Bi;
  detail: Bi;
  tags: Bi[];
};

export const EDUCATION: TimelineItem[] = [
  {
    when: "2026",
    org: { th: "มหาวิทยาลัยสุโขทัยธรรมาธิราช (มสธ.)", en: "Sukhothai Thammathirat Open University" },
    title: { th: "วท.บ. วิทยาการคอมพิวเตอร์", en: "B.Sc. in Computer Science" },
    detail: { th: "สอบครบทุกวิชาแล้ว รอประกาศผลวิชาสุดท้าย", en: "All exams completed, awaiting final results" },
    tags: [{ th: "ปริญญาตรี", en: "Bachelor's" }],
  },
];

export const EXPERIENCE: TimelineItem[] = [
  {
    when: "2022 – 2025",
    org: { th: "Faa Homemade", en: "Faa Homemade" },
    title: { th: "ผู้ก่อตั้งและเจ้าของร้าน", en: "Founder & Owner" },
    detail: {
      th: "ร้านแซนวิชโฮมเมด ดูแลทุกอย่างเองตั้งแต่ผลิต ขาย ไปจนถึงเขียนระบบสั่งซื้อและสต็อกที่ร้านใช้จริงทุกวัน",
      en: "Homemade sandwich shop. I handled everything from production and sales to writing the ordering and stock system the shop used every day.",
    },
    tags: [
      { th: "เจ้าของกิจการ", en: "Business owner" },
      { th: "ระบบใช้งานจริง", en: "Production software" },
    ],
  },
];
