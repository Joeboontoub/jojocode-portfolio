<h1 align="center">🤝 วิธีร่วมพัฒนา <sub>(Contributing)</sub></h1>

<p align="center">
  คู่มือนี้พาตั้งแต่ clone โปรเจกต์จนถึง merge pull request ได้โดยไม่ต้องถามใคร<br>
  <i>This guide takes you from a fresh clone to a merged pull request without having to ask anyone.</i>
</p>

<p align="center">
  <a href="README.md"><b>← README</b></a>
  &nbsp;·&nbsp;
  <a href="AGENTS.md"><b>🤖 AGENTS.md</b></a>
  &nbsp;·&nbsp;
  <a href="#english">English ↓</a>
</p>

> ⚠️ ไฟล์นี้มีสองภาษาในไฟล์เดียว **แก้ส่วนภาษาไทยต้องแก้ส่วนภาษาอังกฤษใน commit เดียวกันเสมอ** (และกลับกัน)
> This file is bilingual. **Change the Thai and English sections together, in the same commit.**

---

## 🇹🇭 ภาษาไทย

ถ้าส่วนไหนอ่านไม่เข้าใจหรือไม่ตรงกับปัจจุบัน การแก้ไฟล์นี้เป็น PR แรกที่ดีมากครับ

### 1. ติดตั้ง (ประมาณ 5 นาที)

ต้องมี **Node.js 24** (ดู `.nvmrc` ถ้าใช้ nvm ให้รัน `nvm use`) และ Git

```bash
git clone https://github.com/Joeboontoub/jojocode-portfolio.git
cd jojocode-portfolio
npm ci
npm run dev        # เปิด http://localhost:3000
```

เติม `?lang=en` หรือ `?lang=th` ท้าย URL เพื่อบังคับภาษา

### 2. โครงสร้างโปรเจกต์

```
app/
  layout.tsx        <html>, ฟอนต์, metadata, สคริปต์เลือกภาษาก่อนหน้าเว็บแสดงผล
  page.tsx          เรียงส่วนต่าง ๆ ของหน้า
  globals.css       สีธีม, พื้นหลังเส้นคอนทัวร์, การจางของรูปโปรไฟล์, animation ของ dialog
  manifest.ts       web app manifest (ไอคอนบนหน้าจอโฮม)
components/         หนึ่งไฟล์ต่อหนึ่งส่วน: Nav, Hero, About, Folders, PortfolioTitle, Portfolio,
                    ProjectDialog, Contact และ T.tsx (ข้อความสองภาษา), icons.tsx
lib/
  content.ts        ข้อความ โปรเจกต์ ทักษะ ไทม์ไลน์ และข้อมูลติดต่อทั้งหมด
  icons.ts          path ของ favicon และเลขเวอร์ชันสำหรับล้าง cache
public/
  img/              รูปและภาพหน้าจอ (ย่อขนาดแล้ว)
  icons/            ชุด favicon
scripts/
  check-bilingual.mjs   ตรวจว่า README, CONTRIBUTING และ SECURITY มีครบสองภาษา
firebase.json       ตั้งค่า hosting: เสิร์ฟ out/, cache, security header
```

**งานส่วนใหญ่เป็นการแก้เนื้อหา ซึ่งแก้แค่ `lib/content.ts`** เช่น จะเพิ่มโปรเจกต์ ให้เพิ่ม object ใน `PROJECTS`
แล้ววางภาพหน้าจอไว้ใน `public/img/`

### 3. การตัดสินใจด้านดีไซน์ (กรุณาคงไว้ หรือคุยกันก่อนเปลี่ยน)

| การตัดสินใจ                                                             | เหตุผล                                                                     |
| --------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| Static export (`output: "export"`) ไม่มี server                         | Firebase Hosting เสิร์ฟแค่ไฟล์ธรรมดา: ฟรี เร็ว ไม่ต้องดูแล server                  |
| แสดงทั้งสองภาษาใน HTML แล้วใช้ CSS ซ่อนภาษาหนึ่ง (`<T th en />`)             | หน้าเว็บไม่กระพริบเป็นภาษาผิดตอนโหลด และทำงานได้โดยไม่ต้องรอ JavaScript            |
| ประกอบอีเมลและเบอร์โทรในเบราว์เซอร์                                       | ไม่มีอยู่ใน HTML จึงไม่ถูกบอตเก็บข้อมูลติดต่อไป                                       |
| เนื้อหาอยู่ไฟล์เดียว (`lib/content.ts`)                                     | คนที่ไม่ใช่นักพัฒนาก็แก้ข้อความได้โดยไม่ต้องแตะโค้ด layout                             |
| CSP แบบเข้มงวด (`'self'` เท่านั้น) ใน `firebase.json`                     | บล็อกสคริปต์จากภายนอกที่ถูกแทรกเข้ามา ถ้าต้องใช้ของจากภายนอก ต้องแก้ CSP ใน PR เดียวกัน |
| animation ของ Motion ตรวจโหมดลดการเคลื่อนไหว                            | เคารพผู้ใช้ที่ปิด animation ในการตั้งค่าเครื่อง                                      |
| ทุกอย่างบน GitHub มีสองภาษา (ไทยก่อน แล้วอังกฤษ) และเอกสารใช้ไฟล์เดียวมีสองภาษา | ให้คนที่ไม่เก่งภาษาอังกฤษตามงานได้ทุกขั้น และถ้าแยกไฟล์ ฉบับแปลจะค่อย ๆ ไม่ตรงกัน         |

### 4. ขั้นตอนการแก้ไข

1. **เลือกหรือเปิด issue** เพื่อให้คนอื่นรู้ว่ามีคนทำเรื่องนี้อยู่ ใช้ template แจ้งปัญหาหรือขอเพิ่ม
2. **สร้าง branch** จาก `main` ล่าสุด:
   ```bash
   git switch main && git pull
   git switch -c feature/short-description   # หรือ fix/…, docs/…, chore/…
   ```
3. **แก้งาน** ให้มีเรื่องเดียวต่อ PR เพราะ PR เล็กรีวิวได้เร็วกว่า
4. **ตรวจในเครื่อง** ด้วยคำสั่งเดียวกับที่ CI รัน:
   ```bash
   npm run format     # จัด format ให้อัตโนมัติ
   npm run check      # lint + ตรวจ type + ตรวจ format + เอกสารสองภาษา
   npm run build      # ต้องผ่าน
   ```
5. **Commit** บรรทัดแรกใช้รูปแบบ `English / ไทย` ขึ้นต้นด้วยคำกริยา รวมไม่เกิน ~72 ตัวอักษร เช่น
   `Add certificates tab / เพิ่มแท็บใบรับรอง` (ไม่ใช่ `added stuff`) ถ้ายาวเกิน ให้บรรทัดแรกเป็นอังกฤษ
   แล้วใส่ภาษาไทยเป็นบรรทัดแรกของเนื้อหา เนื้อหาอธิบายว่า*ทำไม* เป็นภาษาไทยก่อนแล้วตามด้วยอังกฤษ
6. **Push แล้วเปิด pull request** ตั้งชื่อ PR แบบเดียวกับ commit เพราะ PR จะถูก squash และชื่อ PR จะกลายเป็น
   commit บน `main` template จะถามว่าเปลี่ยนอะไร ทำไม ทดสอบอย่างไร ให้เขียนภาษาไทยก่อน แล้วตามด้วยอังกฤษใต้เส้น
   `---` และแนบภาพหน้าจอก่อน/หลังถ้าแก้ UI ใส่ `Closes #<เลข issue>` เพื่อให้ issue ปิดเองเมื่อ merge
7. **เอกสารสองภาษา** ถ้าแก้ README, CONTRIBUTING หรือ SECURITY ต้องแก้ทั้งสองภาษาใน commit เดียวกัน
   ถ้าจำนวนหัวข้อสองภาษาไม่เท่ากัน `npm run check` จะไม่ผ่าน

### 5. รีวิวและปล่อยขึ้นเว็บ

- CI (lint, ตรวจ type, format, เอกสารสองภาษา, build) ต้องผ่านก่อนจึงจะ merge PR ได้
- ถ้าแก้หน้าตา ให้แนบภาพหน้าจอก่อน/หลัง เพื่อให้คนรีวิวเห็นผลโดยไม่ต้องรันเอง
- **GitHub บังคับกฎเหล่านี้ด้วย ruleset** ไม่ได้มีแค่ในเอกสาร:

  | ตั้งค่า                                                                      | ทำไม                                                                                                                                                    |
  | ------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | `main`: ต้องผ่าน PR และ CI (`check-build`) ห้าม force push ห้ามลบ ใช้กับผู้ดูแลด้วย | โค้ดที่ไม่ผ่านการตรวจจะเข้า `main` ไม่ได้ ไม่ว่าใครเป็นคนทำ                                                                                                        |
  | จำนวนคน approve ที่ต้องมี: **0**                                              | ตอนนี้มีผู้ดูแลคนเดียว และ GitHub ไม่ให้ approve PR ของตัวเอง ถ้าตั้งเป็น 1 จะ merge ไม่ได้เลย **เมื่อมีคนเข้าทีมเพิ่ม ให้เปลี่ยนเป็น 1** และเปิด "Require review from Code Owners" |
  | merge ได้แบบ squash อย่างเดียว และลบ branch อัตโนมัติหลัง merge                  | `main` มีหนึ่ง commit ต่อหนึ่งเรื่อง อ่านประวัติได้ง่าย                                                                                                              |
  | Dependabot, secret scanning และ push protection                           | ดู [SECURITY.md](SECURITY.md)                                                                                                                            |

- **การ deploy เป็นขั้นตอนแยก ทำด้วยมือ** ผู้ดูแลทำหลัง merge จาก `main` ล่าสุด:
  ```bash
  git switch main && git pull
  npm ci && npm run build
  firebase deploy --only hosting:portfolio
  ```
  แล้วเปิด https://jojocode.web.app ตรวจว่าการเปลี่ยนแปลงขึ้นเว็บจริงแล้ว

### 6. ทำงานร่วมกันแบบออนไลน์

- อัปเดตความคืบหน้าใน issue หรือ PR ไม่ใช่แค่ในแชต เพื่อให้หาการตัดสินใจย้อนหลังเจอ
- เวลาขอความช่วยเหลือ ให้บอกสิ่งที่คาดไว้ สิ่งที่เกิดขึ้นจริง สิ่งที่ลองแล้ว และแนบภาพหน้าจอหรือข้อความ error
- ติดอยู่เกิน 30–60 นาที ให้ถาม ถามเร็วดีกว่าเจอปัญหาตอนท้าย
- ถ้าตัดสินใจอะไรกันในการคุย ให้สรุปหนึ่งบรรทัดไว้ใน issue ที่เกี่ยวข้อง

---

<a id="english"></a>

## 🇬🇧 English

If something here is unclear or out of date, fixing this file is a welcome first PR.

### 1. Set up (about 5 minutes)

You need **Node.js 24** (see `.nvmrc`; with nvm: `nvm use`) and Git.

```bash
git clone https://github.com/Joeboontoub/jojocode-portfolio.git
cd jojocode-portfolio
npm ci
npm run dev        # open http://localhost:3000
```

Add `?lang=en` or `?lang=th` to the URL to force a language.

### 2. How the project is organised

```
app/
  layout.tsx        <html>, fonts, metadata, the script that picks the language before first paint
  page.tsx          puts the sections in order
  globals.css       theme colours, topographic background, portrait fade, dialog animation
  manifest.ts       web app manifest (home-screen icons)
components/         one file per section: Nav, Hero, About, Folders, PortfolioTitle, Portfolio,
                    ProjectDialog, Contact; plus T.tsx (bilingual text) and icons.tsx
lib/
  content.ts        ALL text, projects, skills, timeline and contact details
  icons.ts          favicon paths and cache-busting version
public/
  img/              photos and screenshots (already resized)
  icons/            favicon set
scripts/
  check-bilingual.mjs   checks README, CONTRIBUTING and SECURITY stay bilingual
firebase.json       hosting: serves out/, cache rules, security headers
```

**Most changes are content changes, and those only touch `lib/content.ts`.** For example, to add a project,
append an object to `PROJECTS` and put its screenshots in `public/img/`.

### 3. Design decisions (please keep them, or discuss first)

| Decision                                                                                  | Why                                                                                                     |
| ----------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| Static export (`output: "export"`), no server                                             | Firebase Hosting serves plain files: free, fast, nothing to maintain.                                   |
| Both languages rendered, CSS hides one (`<T th en />`)                                    | No flash of the wrong language on load; works without waiting for JavaScript.                           |
| Email and phone assembled in the browser                                                  | Keeps them out of the HTML, away from scrapers.                                                         |
| Content in one file (`lib/content.ts`)                                                    | Non-developers can update text without touching layout code.                                            |
| Strict CSP (`'self'` only) in `firebase.json`                                             | Blocks injected third-party scripts. Adding an external resource means updating the CSP in the same PR. |
| Motion animations check reduced-motion                                                    | Respects visitors who turn off animation in their OS settings.                                          |
| Everything on GitHub is bilingual (Thai first, then English); docs are one bilingual file | Teammates who are not strong in English can follow every step, and separate translated files drift.     |

### 4. Making a change

1. **Pick or open an issue** so others know you are on it. Use the bug or feature template.
2. **Create a branch** from an up-to-date `main`:
   ```bash
   git switch main && git pull
   git switch -c feature/short-description   # or fix/…, docs/…, chore/…
   ```
3. **Make the change.** Keep it to one topic; small PRs get reviewed faster.
4. **Check locally**, the same checks CI runs:
   ```bash
   npm run format     # fixes formatting
   npm run check      # lint + type check + format check + bilingual docs
   npm run build      # must succeed
   ```
5. **Commit** with an `English / ไทย` subject, imperative, under ~72 characters in total, e.g.
   `Add certificates tab / เพิ่มแท็บใบรับรอง` (not `added stuff`). If both do not fit, use an English subject and
   put the Thai as the first body line. Use the body to explain _why_, in Thai and then English.
6. **Push and open a pull request.** Title it like a commit: PRs are squash-merged, so the title becomes the commit
   on `main`. The template asks for what, why and how you tested; write Thai first, then English below the `---`
   line, and attach before/after screenshots for UI changes. Write `Closes #<issue>` so the issue closes on merge.
7. **Bilingual docs.** When you change README, CONTRIBUTING or SECURITY, change both languages in the same commit.
   `npm run check` fails if the two languages do not have the same headings.

### 5. Review and release

- CI (lint, type check, format, bilingual docs, build) must pass before a PR can be merged.
- For visual changes, attach before/after screenshots so reviewers can see the result without running it.
- **GitHub enforces these rules with rulesets**, not only this document:

  | Setting                                                                                                                | Why                                                                                                                                                                                             |
  | ---------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | `main`: pull request and passing CI (`check-build`) required; no force push or deletion; applies to the maintainer too | Code that fails the checks cannot reach `main`, whoever wrote it.                                                                                                                               |
  | Required approvals: **0**                                                                                              | There is one maintainer, and GitHub does not let you approve your own PR, so 1 would block every merge. **When a teammate joins, raise it to 1** and turn on "Require review from Code Owners". |
  | Squash merge only; branches deleted after merge                                                                        | One commit per topic on `main`, so the history is easy to read.                                                                                                                                 |
  | Dependabot, secret scanning and push protection                                                                        | See [SECURITY.md](SECURITY.md).                                                                                                                                                                 |

- **Deploying is a separate, manual step** done by the maintainer after merging, from an up-to-date `main`:
  ```bash
  git switch main && git pull
  npm ci && npm run build
  firebase deploy --only hosting:portfolio
  ```
  Then open https://jojocode.web.app and check the change is live.

### 6. Working together remotely

- Post updates in the issue or PR, not only in chat, so decisions stay findable.
- When asking for help, include what you expected, what happened, what you tried, and a screenshot or error text.
- Stuck for more than 30–60 minutes? Ask. Early questions are cheaper than late surprises.
- Decisions made on a call: write a one-line summary in the related issue.
