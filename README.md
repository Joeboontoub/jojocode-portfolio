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
เว็บหน้าเดียวที่เขียนเองทั้งหมดด้วย HTML, CSS และ JavaScript ล้วน (ไม่ใช้เทมเพลตหรือเฟรมเวิร์ก)
- **สลับภาษาไทย/อังกฤษ** ได้ทันที และเลือกภาษาให้อัตโนมัติตามเบราว์เซอร์ (ใช้ `?lang=en` บังคับภาษาได้)
- **รองรับมือถือ** และผู้ใช้ที่ตั้งค่าลดการเคลื่อนไหว (`prefers-reduced-motion`)
- ธีมเขียว-ทองเดียวกับแบนเนอร์ LinkedIn
- ขนาดรวมประมาณ 0.5 MB รูปย่อตามขนาดที่แสดงจริง
- Deploy บน Firebase Hosting พร้อมตั้ง Cache-Control ให้ผู้ชมเห็นเวอร์ชันใหม่ทันทีหลังอัปเดต

## 🇬🇧 English
A single page written by hand in plain HTML, CSS and JavaScript (no template, no framework).
- **Thai / English toggle**, defaulting to the browser language (`?lang=en` forces English)
- **Responsive**, and respects `prefers-reduced-motion`
- Green and gold theme matching my LinkedIn banner
- About 0.5 MB in total; images resized to their displayed size
- Deployed on Firebase Hosting with Cache-Control headers so updates show immediately

## Projects featured
| Project | Repository |
|---|---|
| 🏥 MhorPorn hospital queue (Spring Boot server) | [MhorPorn-Queue-System](https://github.com/Joeboontoub/MhorPorn-Queue-System) |
| 📱 MhorPorn Android app | [MhorPorn-Queue-App](https://github.com/Joeboontoub/MhorPorn-Queue-App) |
| 🥪 Order-in-Store (real-time ordering for my shop) | [order-in-store](https://github.com/Joeboontoub/order-in-store) |
| 🎮 "She Likes You" Unity horror game | [SheLikesYou-Portfolio](https://github.com/Joeboontoub/SheLikesYou-Portfolio) |

## Run locally
```bash
firebase emulators:start --only hosting   # then open http://localhost:5000
```
Contact details are set in one place: `public/js/main.js` (`CONTACT`).
