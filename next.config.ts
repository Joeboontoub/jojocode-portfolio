import type { NextConfig } from "next";

// เว็บนี้ build เป็นไฟล์ static ล้วน (โฟลเดอร์ out/) แล้วอัปขึ้น Firebase Hosting
// Static export: `npm run build` writes plain HTML/CSS/JS to out/, which Firebase Hosting serves.
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true }, // Firebase Hosting has no image optimizer; images are pre-sized
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
