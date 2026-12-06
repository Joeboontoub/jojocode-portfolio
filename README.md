<h1 align="center">🌐 JoJoCode Portfolio</h1>

<p align="center">
  เว็บพอร์ตโฟลิโอของ ประวุฒิ แจ่มพิศ (Junior Software Developer)<br>
  <i>Personal portfolio of Prawut Jempit, junior software developer.</i>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs" alt="Next.js 16">
  <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black" alt="React 19">
  <img src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/Tailwind%20CSS-4-06B6D4?logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4">
  <img src="https://img.shields.io/badge/Firebase-Hosting-FFCA28?logo=firebase&logoColor=black" alt="Firebase Hosting">
  <br>
  <a href="https://github.com/Joeboontoub/jojocode-portfolio/actions/workflows/ci.yml"><img src="https://github.com/Joeboontoub/jojocode-portfolio/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT%20(code%20only)-blue" alt="License: MIT (code only)"></a>
</p>

<p align="center">
  <a href="https://jojocode.web.app"><b>▶ jojocode.web.app</b></a>
  &nbsp;·&nbsp;
  <a href="CONTRIBUTING.md"><b>🤝 วิธีร่วมพัฒนา / Contributing</b></a>
  &nbsp;·&nbsp;
  <a href="#english">English ↓</a>
</p>

<p align="center">
  <img src="public/img/og.jpg" alt="Portfolio preview" width="720">
</p>

---

## 🇹🇭 ภาษาไทย

### เกี่ยวกับเว็บนี้

เว็บหน้าเดียวสร้างด้วย **React + Next.js + Tailwind CSS** และ Motion สำหรับแอนิเมชัน

- ธีมมืด/สว่างพร้อมเส้นคอนทัวร์ เมนูลอยแบบ pill และแอนิเมชันตามการเลื่อนหน้า
- **สลับภาษาไทย/อังกฤษ** ได้ทันที ไม่กระพริบตอนโหลด และเลือกภาษาให้อัตโนมัติตามเบราว์เซอร์ (ใช้ `?lang=en` บังคับภาษาได้)
- **รองรับมือถือ** และผู้ใช้ที่ตั้งค่าลดการเคลื่อนไหว (`prefers-reduced-motion`)
- Build เป็นไฟล์ static (`out/`) แล้ว deploy บน Firebase Hosting

### โปรเจกต์ที่แสดงในเว็บ

| โปรเจกต์                                            | Repository                                                                    |
| -------------------------------------------------- | ----------------------------------------------------------------------------- |
| 🥪 เว็บสั่งแซนวิชล่วงหน้าแบบ 3D ของร้านผม (three.js)      | [faa-preorder](https://github.com/Joeboontoub/faa-preorder)                   |
| ❄️ เว็บร้าน KKT งานไฟฟ้า ชุมพร (งานลูกค้าจริง)            | [kkt-service](https://github.com/Joeboontoub/kkt-service)                     |
| 🏥 ระบบคิวโรงพยาบาล MhorPorn (เซิร์ฟเวอร์ Spring Boot) | [MhorPorn-Queue-System](https://github.com/Joeboontoub/MhorPorn-Queue-System) |
| 📱 แอป Android ของ MhorPorn                        | [MhorPorn-Queue-App](https://github.com/Joeboontoub/MhorPorn-Queue-App)       |
| 🥪 Order-in-Store (ระบบสั่งอาหารแบบเรียลไทม์ของร้านผม)  | [order-in-store](https://github.com/Joeboontoub/order-in-store)               |
| 🎮 เกมสยองขวัญ "She Likes You" (Unity)              | [SheLikesYou-Portfolio](https://github.com/Joeboontoub/SheLikesYou-Portfolio) |

### วิธีรัน

```bash
npm ci
npm run dev        # http://localhost:3000
npm run check      # lint + ตรวจ type + format + เอกสารสองภาษา
npm run build      # สร้างเว็บแบบ static ไว้ที่ out/
firebase deploy --only hosting:portfolio   # หลัง build แล้ว (เปลี่ยนเว็บจริงทันที)
```

ข้อความ โปรเจกต์ และข้อมูลติดต่อทั้งหมดอยู่ในไฟล์เดียว: `lib/content.ts`

### การทำงานเป็นทีม

- `main` เปลี่ยนได้ผ่าน pull request ที่ CI ผ่านแล้วเท่านั้น (GitHub ruleset)
- Dependabot, secret scanning และ push protection เปิดอยู่ ดู [SECURITY.md](SECURITY.md)
- ทุกอย่างบน GitHub เป็นสองภาษา ดูวิธีทำงานใน [CONTRIBUTING.md](CONTRIBUTING.md) และกฎสำหรับ AI ใน [AGENTS.md](AGENTS.md)

### สัญญาอนุญาต

โค้ดใช้สัญญาอนุญาต [MIT](LICENSE) **ยกเว้นรูปภาพ ชื่อ ข้อความประวัติ และข้อมูลส่วนตัว** (รายละเอียดอยู่ท้ายไฟล์ LICENSE)

---

<a id="english"></a>

## 🇬🇧 English

### About

A single-page portfolio built with **React, Next.js and Tailwind CSS**, animated with Motion.

- Dark-to-light theme with topographic lines, a floating pill menu and scroll-driven animation
- **Thai / English toggle** with no flash on load, defaulting to the browser language (`?lang=en` forces English)
- **Responsive**, and respects `prefers-reduced-motion`
- Built as a static export (`out/`) and deployed on Firebase Hosting

### Projects featured

| Project                                              | Repository                                                                    |
| ---------------------------------------------------- | ----------------------------------------------------------------------------- |
| 🥪 3D sandwich pre-order site for my shop (three.js) | [faa-preorder](https://github.com/Joeboontoub/faa-preorder)                   |
| ❄️ KKT Electrical shop website (real client)         | [kkt-service](https://github.com/Joeboontoub/kkt-service)                     |
| 🏥 MhorPorn hospital queue (Spring Boot server)      | [MhorPorn-Queue-System](https://github.com/Joeboontoub/MhorPorn-Queue-System) |
| 📱 MhorPorn Android app                              | [MhorPorn-Queue-App](https://github.com/Joeboontoub/MhorPorn-Queue-App)       |
| 🥪 Order-in-Store (real-time ordering for my shop)   | [order-in-store](https://github.com/Joeboontoub/order-in-store)               |
| 🎮 "She Likes You" Unity horror game                 | [SheLikesYou-Portfolio](https://github.com/Joeboontoub/SheLikesYou-Portfolio) |

### Run locally

```bash
npm ci
npm run dev        # http://localhost:3000
npm run check      # lint + type check + format + bilingual docs
npm run build      # static site in out/
firebase deploy --only hosting:portfolio   # after build (changes the live site)
```

All text, projects and contact details live in one file: `lib/content.ts`.

### Working as a team

- `main` changes only through pull requests with passing CI (GitHub ruleset).
- Dependabot, secret scanning and push protection are on; see [SECURITY.md](SECURITY.md).
- Everything on GitHub is bilingual. See [CONTRIBUTING.md](CONTRIBUTING.md) for the workflow and [AGENTS.md](AGENTS.md) for AI agents.

### License

The code is [MIT](LICENSE) licensed, **except the photos, name, biography text and personal details** (see the end of the LICENSE file).
