<h1 align="center">🌐 JoJoCode Portfolio</h1>

<p align="center">
  เว็บพอร์ตโฟลิโอของ ประวุฒิ แจ่มพิศ (Junior Software Developer)<br>
  <i>Personal portfolio of Prawut Jempit, junior software developer.</i>
</p>

<p align="center">
  <a href="https://jojocode.web.app"><b>jojocode.web.app</b></a>
</p>

<p align="center">
  <img src="public/img/og.jpg" alt="Portfolio preview" width="720">
</p>

## 🇹🇭 ภาษาไทย

เว็บหน้าเดียวสร้างด้วย **React + Next.js + Tailwind CSS** และ Motion สำหรับแอนิเมชัน

- ธีมมืด/สว่างพร้อมเส้นคอนทัวร์ เมนูลอยแบบ pill และแอนิเมชันตามการเลื่อนหน้า
- **สลับภาษาไทย/อังกฤษ** ได้ทันที ไม่กระพริบตอนโหลด และเลือกภาษาให้อัตโนมัติตามเบราว์เซอร์ (ใช้ `?lang=en` บังคับภาษาได้)
- **รองรับมือถือ** และผู้ใช้ที่ตั้งค่าลดการเคลื่อนไหว (`prefers-reduced-motion`)
- Build เป็นไฟล์ static (`out/`) แล้ว deploy บน Firebase Hosting

## 🇬🇧 English

A single-page portfolio built with **React, Next.js and Tailwind CSS**, animated with Motion.

- Dark-to-light theme with topographic lines, a floating pill menu and scroll-driven animation
- **Thai / English toggle** with no flash on load, defaulting to the browser language (`?lang=en` forces English)
- **Responsive**, and respects `prefers-reduced-motion`
- Built as a static export (`out/`) and deployed on Firebase Hosting

## Projects featured

| Project                                            | Repository                                                                    |
| -------------------------------------------------- | ----------------------------------------------------------------------------- |
| 🏥 MhorPorn hospital queue (Spring Boot server)    | [MhorPorn-Queue-System](https://github.com/Joeboontoub/MhorPorn-Queue-System) |
| 📱 MhorPorn Android app                            | [MhorPorn-Queue-App](https://github.com/Joeboontoub/MhorPorn-Queue-App)       |
| 🥪 Order-in-Store (real-time ordering for my shop) | [order-in-store](https://github.com/Joeboontoub/order-in-store)               |
| 🎮 "She Likes You" Unity horror game               | [SheLikesYou-Portfolio](https://github.com/Joeboontoub/SheLikesYou-Portfolio) |

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in out/
firebase deploy --only hosting:portfolio
```

All text, projects and contact details live in one file: `lib/content.ts`.
