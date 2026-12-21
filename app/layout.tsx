import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Prompt } from "next/font/google";
import { MotionProvider } from "@/components/MotionProvider";
import { ICONS } from "@/lib/icons";
import "./globals.css";

const prompt = Prompt({
  variable: "--font-prompt",
  subsets: ["latin", "thai"],
  weight: ["400", "500", "600", "700", "800"],
});

const mono = JetBrains_Mono({
  variable: "--font-mono-jb",
  subsets: ["latin"],
  weight: ["400", "600"],
});

const title = "Prawut Jempit | Junior Software Developer";
const description =
  "Portfolio of Prawut Jempit (ประวุฒิ แจ่มพิศ), junior software developer: Java, Spring Boot, Android, JavaScript, Firebase and Unity.";

export const metadata: Metadata = {
  metadataBase: new URL("https://jojocode.web.app"),
  title,
  description,
  // ไอคอนบนแท็บ (ดู lib/icons.ts) / tab icon, see lib/icons.ts
  icons: {
    icon: [
      { url: ICONS.svg, type: "image/svg+xml" },
      { url: ICONS.ico, sizes: "any" },
    ],
    apple: ICONS.apple,
  },
  openGraph: {
    title,
    description: "Java · Spring Boot · Android · JavaScript · Firebase · Unity. Real projects with source code.",
    images: ["/img/og.jpg"],
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#060a14",
};

// เลือกภาษาก่อนหน้าเว็บแสดงผล: ?lang= > ภาษาที่เคยเลือก > ภาษาของเบราว์เซอร์
// Picks the language before first paint: ?lang= > saved choice > browser language.
const langScript = `(function(){try{
var q=new URLSearchParams(location.search).get('lang'),s=null;
try{s=localStorage.getItem('lang')}catch(e){}
var l=(q==='th'||q==='en')?q:(s==='th'||s==='en')?s:((navigator.language||'').toLowerCase().indexOf('th')===0?'th':'en');
document.documentElement.dataset.lang=l;document.documentElement.lang=l;
}catch(e){}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="th"
      data-lang="th"
      suppressHydrationWarning
      className={`${prompt.variable} ${mono.variable} antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: langScript }} />
      </head>
      <body className="bg-ink font-sans text-white">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
