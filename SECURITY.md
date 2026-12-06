<h1 align="center">🔒 ความปลอดภัย <sub>(Security policy)</sub></h1>

<p align="center">
  <a href="README.md"><b>← README</b></a>
  &nbsp;·&nbsp;
  <a href="#english">English ↓</a>
</p>

> ⚠️ ไฟล์นี้มีสองภาษาในไฟล์เดียว **แก้ภาษาหนึ่งต้องแก้อีกภาษาใน commit เดียวกัน**
> This file is bilingual. **Change the Thai and English sections together, in the same commit.**

---

## 🇹🇭 ภาษาไทย

### แจ้งช่องโหว่

**อย่าเปิด issue สาธารณะ** ให้แจ้งแบบส่วนตัวที่
[Security → Report a vulnerability](https://github.com/Joeboontoub/jojocode-portfolio/security/advisories/new)
ผู้ดูแลจะตอบกลับภายใน 7 วัน และจะเปิดเผยรายละเอียดหลังจากแก้ไขแล้วเท่านั้น

### ขอบเขต

- เว็บไซต์ https://jojocode.web.app และโค้ดใน repo นี้ (ดูแลเฉพาะเวอร์ชันล่าสุดบน `main`)
- เว็บนี้เป็นหน้า static ไม่มีระบบล็อกอิน ฐานข้อมูล หรือแบบฟอร์มเก็บข้อมูล ความเสี่ยงหลักจึงอยู่ที่ dependency,
  การตั้งค่า hosting (CSP และ security header ใน `firebase.json`) และ secret ที่อาจหลุดเข้า repo

### สิ่งที่ repo นี้ทำไว้แล้ว

| มาตรการ                                                 | ป้องกันอะไร                                                 |
| ------------------------------------------------------- | --------------------------------------------------------- |
| CSP แบบ `'self'` และ security header ใน `firebase.json` | สคริปต์จากภายนอกที่ถูกแทรกเข้ามาจะไม่ถูกรัน                        |
| อีเมลและเบอร์โทรประกอบในเบราว์เซอร์                         | บอตที่อ่าน HTML เก็บข้อมูลติดต่อไปไม่ได้                            |
| Secret scanning + push protection                       | GitHub บล็อกการ push ที่มี token หรือ key                      |
| Dependabot alerts และ security updates                  | แจ้งเตือนและเปิด PR เมื่อ dependency มีช่องโหว่                   |
| Ruleset ของ `main`                                      | ต้องผ่าน pull request และ CI ห้าม force push และห้ามลบ branch |
| CI ใช้สิทธิ์แค่อ่าน ไม่มี secret และล็อก action ด้วย commit SHA   | action ที่ถูกแก้ไขหรือถูกยึด tag จะไม่ถูกนำมารัน                    |
| `CODEOWNERS`                                            | การแก้ `.github/` และ `firebase.json` ต้องผ่านผู้ดูแล           |

---

<a id="english"></a>

## 🇬🇧 English

### Reporting a vulnerability

**Do not open a public issue.** Report it privately at
[Security → Report a vulnerability](https://github.com/Joeboontoub/jojocode-portfolio/security/advisories/new).
The maintainer replies within 7 days and discloses details only after a fix is released.

### Scope

- The site https://jojocode.web.app and the code in this repository (only the latest `main` is supported).
- The site is static: no login, database or data-collecting forms. The main risks are dependencies, hosting
  configuration (CSP and security headers in `firebase.json`) and secrets accidentally committed.

### What this repository already does

| Measure                                                                  | Protects against                                                        |
| ------------------------------------------------------------------------ | ----------------------------------------------------------------------- |
| `'self'`-only CSP and security headers in `firebase.json`                | Injected third-party scripts do not run                                 |
| Email and phone assembled in the browser                                 | Scrapers reading the HTML cannot harvest contact details                |
| Secret scanning + push protection                                        | GitHub blocks pushes that contain tokens or keys                        |
| Dependabot alerts and security updates                                   | Alerts and opens PRs when a dependency has a vulnerability              |
| Ruleset on `main`                                                        | Changes need a pull request and passing CI; no force pushes or deletion |
| CI with read-only permissions, no secrets, actions pinned to commit SHAs | A modified or hijacked action tag cannot run                            |
| `CODEOWNERS`                                                             | Changes to `.github/` and `firebase.json` go through the maintainer     |
